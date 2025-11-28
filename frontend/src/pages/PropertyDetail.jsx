import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getPropertyByIdRequest } from "../api/property";
import { useProperties } from "../context/PropertyContext";
import Navbar from "../components/Navbar";
import EditPropertyModal from "../modals/EditPropertyModal";
import DeletePropertyModal from "../modals/DeletePropertyModal";

export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { deleteProperty } = useProperties();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  useEffect(() => {
    async function loadProperty() {
      try {
        const res = await getPropertyByIdRequest(id);
        setProperty(res.data);
      } catch (err) {
        console.error(err);
        setError("Error al cargar la propiedad.");
      } finally {
        setLoading(false);
      }
    }
    loadProperty();
  }, [id]);

  if (loading || authLoading)
    return <p className="text-center mt-10">Cargando propiedad...</p>;

  if (error)
    return <p className="text-center mt-10 text-red-500">{error}</p>;

  if (!property)
    return <p className="text-center mt-10">Propiedad no encontrada.</p>;

  const ownerId = property.owner?._id || property.owner?.id;
  const userId = user?._id || user?.id;
  const isOwner = ownerId?.toString() === userId?.toString();

  const handleDelete = async () => {
    try {
      await deleteProperty(property._id);
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Error al eliminar la propiedad");
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-10">

        {/* Botón Volver */}
        <button
          onClick={() => navigate(-1)}
          className="cursor-pointer mb-6 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
        >
          ← Volver
        </button>

        {/* Imagen principal (Hero) */}
        {property.images?.length > 0 && (
          <div className="mb-8">
            <img
              src={property.images[0]}
              className="w-full h-80 object-cover rounded-xl shadow-lg"
              alt="main"
            />

            {property.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3 mt-4">
                {property.images.slice(1).map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`img-${idx}`}
                    className="h-28 rounded-lg object-cover shadow hover:opacity-90 transition"
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Información principal */}
        <div className="space-y-2 mb-8">
          <h1 className="text-3xl font-semibold text-gray-800">
            {property.title}
          </h1>

          <h2 className="text-2xl font-bold text-green-700">
            ${property.price.toLocaleString()}
          </h2>
        </div>

        {/* Card principal */}
        <div className="bg-white shadow-md rounded-xl p-8 space-y-6">

          {/* Sección Detalles */}
          <div>
            <h3 className="text-xl font-semibold border-b pb-2 mb-3">Detalles</h3>
            <p><strong>Descripción:</strong> {property.description}</p>
            <p><strong>Ubicación:</strong> {property.location}</p>
            <p>
              <strong>Categoría:</strong>{" "}
              {property.category === "rent" ? "Arriendo" : "Venta"}
            </p>
            <p><strong>Tipo:</strong> {property.type}</p>
          </div>

          {/* Propietario */}
          <div>
            <h3 className="text-xl font-semibold border-b pb-2 mb-3">Propietario</h3>
            <p><strong>Username:</strong> {property.owner?.username}</p>
            <p><strong>Email:</strong> {property.owner?.email}</p>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-xl font-semibold border-b pb-2 mb-3">Información de contacto</h3>
            <p><strong>Teléfono:</strong> {property.contactInfo?.phone}</p>
            <p><strong>Email:</strong> {property.contactInfo?.email}</p>
            <p><strong>WhatsApp:</strong> {property.contactInfo?.whatsapp}</p>
          </div>

          {/* Botones de acciones (solo dueño) */}
          {isOwner && (
            <div className="pt-4 flex gap-4">
              <button
                className="cursor-pointer px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                onClick={() => setOpenEdit(true)}
              >
                Editar
              </button>

              <button
                className="cursor-pointer px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                onClick={() => setOpenDelete(true)}
              >
                Eliminar
              </button>
            </div>
          )}
        </div>
      </div>

      <EditPropertyModal open={openEdit} onClose={() => setOpenEdit(false)} property={property} />
      <DeletePropertyModal open={openDelete} onClose={() => setOpenDelete(false)} onDelete={handleDelete} />
    </>
  );
}
