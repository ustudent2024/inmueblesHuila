import { useState } from "react";
import { useProperties } from "../context/PropertyContext";
import { useUser } from "../context/UserContext";

export default function CreatePropertyModal({ open, onClose }) {
  const { createProperty } = useProperties();
  const { profile } = useUser();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    location: "Other",
    category: "rent",
    type: "apartment",
    images: [""],
    contactInfo: {
      phone: "",
      email: profile?.email || "",
      whatsapp: "",
    },
  });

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
      await createProperty(formData);
      onClose();
      setFormData({
        title: "",
        description: "",
        price: "",
        location: "Other",
        category: "rent",
        type: "apartment",
        images: [""],
        contactInfo: { phone: "", email: profile?.email || "", whatsapp: "" },
      });
    } catch (error) {
      console.error(error);
      alert("Error al crear la propiedad");
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 animate-fadeIn border border-gray-100">
        
        {/* Título */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Crear Propiedad
        </h2>

        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>

          {/* Inputs */}
          <input
            type="text"
            name="title"
            placeholder="Título"
            value={formData.title}
            onChange={handleChange}
            required
            className="input-field"
          />

          <textarea
            name="description"
            placeholder="Descripción"
            value={formData.description}
            onChange={handleChange}
            required
            className="input-field h-28 resize-none"
          />

          <input
            type="number"
            name="price"
            placeholder="Precio"
            value={formData.price}
            onChange={handleChange}
            required
            className="input-field"
          />

          <select
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="input-field"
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
            className="input-field"
          >
            <option value="rent">Rent</option>
            <option value="sale">Sale</option>
          </select>

          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="input-field"
          >
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="studio">Studio</option>
          </select>

          <input
            type="text"
            name="images"
            placeholder="URL de imagen"
            value={formData.images[0]}
            onChange={handleChange}
            className="input-field"
          />

          {/* Contact info */}
          <input
            type="text"
            name="contactInfo.phone"
            placeholder="Teléfono"
            value={formData.contactInfo.phone}
            onChange={handleChange}
            className="input-field"
          />

          <input
            type="email"
            name="contactInfo.email"
            placeholder="Email"
            value={formData.contactInfo.email}
            onChange={handleChange}
            className="input-field"
          />

          <input
            type="text"
            name="contactInfo.whatsapp"
            placeholder="WhatsApp"
            value={formData.contactInfo.whatsapp}
            onChange={handleChange}
            className="input-field"
          />

          {/* Botones */}
          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300 transition cursor-pointer"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition cursor-pointer shadow-sm hover:shadow-md"
            >
              Crear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
