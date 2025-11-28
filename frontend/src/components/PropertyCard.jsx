import { Link } from "react-router-dom";

export default function PropertyCard({ property }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all cursor-pointer group">
      
      {/* Imagen */}
      <div className="overflow-hidden h-56">
        <img
          src={property.images?.[0] || "https://via.placeholder.com/400"}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-5">
        
        {/* Título */}
        <h2 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition">
          {property.title}
        </h2>

        {/* Ubicación */}
        <p className="text-gray-500 text-sm mt-1">
          {property.location}
        </p>

        {/* Precio */}
        <p className="text-xl font-bold text-green-700 mt-3">
          ${property.price.toLocaleString()}
        </p>

        {/* Descripción */}
        <p className="text-sm text-gray-500 mt-2 line-clamp-2">
          {property.description}
        </p>

        {/* Botón */}
        <Link
          to={`/property/${property._id}`}
          className="block mt-4 bg-blue-600 hover:bg-blue-700 text-white text-center py-2.5 rounded-xl font-medium transition cursor-pointer shadow-sm hover:shadow-md"
        >
          Ver detalle
        </Link>
      </div>
    </div>
  );
}
