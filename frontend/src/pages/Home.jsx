import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useProperties } from "../context/PropertyContext";
import PropertyCard from "../components/PropertyCard";
import Navbar from "../components/Navbar";

export default function Home() {
  const { properties, getAllProperties, loading } = useProperties();

  useEffect(() => {
    getAllProperties();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-10">

        {/* === CATEGORÍAS DESTACADAS === */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">

          {[
            { label: "En venta", to: "/search?category=sale" },
            { label: "En renta", to: "/search?category=rent" },
            { label: "Casas", to: "/search?type=house" },
            { label: "Apartamentos", to: "/search?type=apartment" },
            { label: "Estudios", to: "/search?type=studio" },
          ].map((cat) => (
            <Link
              key={cat.label}
              to={cat.to}
              className="px-5 py-2.5 bg-white rounded-xl border border-gray-200 shadow-sm 
              hover:shadow-md hover:bg-gray-50 transition transform hover:scale-[1.02]"
            >
              {cat.label}
            </Link>
          ))}

          {/* BOTÓN MIS PROPIEDADES */}
          <Link
            to="/search?mine=true"
            className="px-5 py-2.5 bg-blue-600 text-white rounded-xl shadow 
            hover:bg-blue-700 hover:shadow-md transition transform hover:scale-[1.02]"
          >
            Mis propiedades
          </Link>

        </div>

        {/* === LISTADO DE PROPIEDADES === */}
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Propiedades Disponibles
        </h1>

        {loading && (
          <p className="text-gray-600 text-lg">Cargando propiedades...</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {properties.map((p) => (
            <PropertyCard key={p._id} property={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
