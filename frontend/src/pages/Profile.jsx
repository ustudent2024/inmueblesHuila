import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useUser } from "../context/UserContext";

export default function Profile() {
  const { profile, updateProfile, loadingProfile } = useUser();
  const [editing, setEditing] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    location: "",
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        username: profile.username,
        email: profile.email,
        location: profile.location,
      });
    }
  }, [profile]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      await updateProfile(formData);
      setEditing(false);
    } catch (error) {
      console.error(error);
    }
  };

  if (loadingProfile) return <p className="text-center mt-10">Cargando...</p>;

  if (!profile)
    return <p className="text-center mt-10">Debes iniciar sesión.</p>;

  return (
    <div>
      <Navbar />

      <div className="max-w-lg mx-auto mt-10 bg-white p-6 shadow rounded">
        <h2 className="text-2xl font-semibold mb-4">Mi Perfil</h2>

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium">Nombre de usuario</label>
            <input
              type="text"
              name="username"
              disabled={!editing}
              value={formData.username}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded bg-gray-100 disabled:bg-gray-200"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Correo</label>
            <input
              type="email"
              name="email"
              disabled={!editing}
              value={formData.email}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded bg-gray-100 disabled:bg-gray-200"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Ubicación</label>
            <select
              name="location"
              disabled={!editing}
              value={formData.location}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded bg-gray-100 disabled:bg-gray-200"
            >
              <option value="Neiva">Neiva</option>
              <option value="Pitalito">Pitalito</option>
              <option value="Garzón">Garzón</option>
              <option value="Campoalegre">Campoalegre</option>
              <option value="Other">Otro</option>
            </select>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          {!editing ? (
            <button
              onClick={() => setEditing(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Editar
            </button>
          ) : (
            <>
              <button
                onClick={() => {
                  setEditing(false);
                  setFormData({
                    username: profile.username,
                    email: profile.email,
                    location: profile.location,
                  });
                }}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
              >
                Cancelar
              </button>

              <button
                onClick={handleSave}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Guardar
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
