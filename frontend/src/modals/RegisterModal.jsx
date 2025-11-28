import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function RegisterModal({ open, onClose }) {
  const { register } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [location, setLocation] = useState("Other");

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await register(username, email, password, location);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <div className="bg-white p-7 rounded-xl shadow-xl w-full max-w-sm border border-gray-200">
        
        <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">
          Crear Cuenta
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <input
            type="text"
            placeholder="Nombre de usuario"
            className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="email"
            placeholder="Correo"
            className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
            onChange={(e) => setPassword(e.target.value)}
          />

          <select
            className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="Neiva">Neiva</option>
            <option value="Pitalito">Pitalito</option>
            <option value="Garzón">Garzón</option>
            <option value="Campoalegre">Campoalegre</option>
            <option value="Other">Otro</option>
          </select>

          <button className="w-full bg-green-600 text-white py-2.5 rounded-lg hover:bg-green-700 transition font-medium cursor-pointer">
            Registrarme
          </button>
        </form>

        <button
          className="mt-5 w-full text-gray-500 hover:text-gray-700 transition"
          onClick={onClose}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
