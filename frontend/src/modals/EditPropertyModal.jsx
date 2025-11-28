import { useState, useEffect } from "react";
import { useProperties } from "../context/PropertyContext";

export default function EditPropertyModal({ open, onClose, property }) {
  const { updateProperty } = useProperties();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    location: "Other",
    category: "rent",
    type: "apartment",
    images: [""],
    contactInfo: { phone: "", email: "", whatsapp: "" },
  });

  useEffect(() => {
    if (property) {
      setFormData({
        title: property.title,
        description: property.description,
        price: property.price,
        location: property.location,
        category: property.category,
        type: property.type,
        images: property.images.length ? property.images : [""],
        contactInfo: property.contactInfo || { phone: "", email: "", whatsapp: "" },
      });
    }
  }, [property]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("contactInfo.")) {
      const key = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        contactInfo: { ...prev.contactInfo, [key]: value },
      }));
    } else if (name === "images") {
      setFormData((prev) => ({ ...prev, images: [value] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProperty(property._id, formData);
      onClose();
    } catch (error) {
      console.error(error);
      alert("Error al actualizar la propiedad");
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white p-7 rounded-xl shadow-xl w-full max-w-lg border border-gray-200">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Editar Propiedad
        </h2>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Título"
            value={formData.title}
            onChange={handleChange}
            required
            className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />

          <textarea
            name="description"
            placeholder="Descripción"
            value={formData.description}
            onChange={handleChange}
            required
            className="border rounded-lg px-4 py-2.5 h-24 resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />

          <input
            type="number"
            name="price"
            placeholder="Precio"
            value={formData.price}
            onChange={handleChange}
            required
            className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />

          <select
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            <option value="Neiva">Neiva</option>
            <option value="Pitalito">Pitalito</option>
            <option value="Garzón">Garzón</option>
            <option value="Campoalegre">Campoalegre</option>
            <option value="Other">Otro</option>
          </select>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            <option value="rent">Arriendo</option>
            <option value="sale">Venta</option>
          </select>

          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            <option value="apartment">Apartamento</option>
            <option value="house">Casa</option>
            <option value="studio">Estudio</option>
          </select>

          <input
            type="text"
            name="images"
            placeholder="URL de imagen"
            value={formData.images[0]}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              name="contactInfo.phone"
              placeholder="Teléfono"
              value={formData.contactInfo.phone}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
            <input
              type="email"
              name="contactInfo.email"
              placeholder="Correo"
              value={formData.contactInfo.email}
              onChange={handleChange}
              className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          <input
            type="text"
            name="contactInfo.whatsapp"
            placeholder="WhatsApp"
            value={formData.contactInfo.whatsapp}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />

          <div className="flex justify-end gap-3 mt-5">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
