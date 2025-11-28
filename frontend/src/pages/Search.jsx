import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useProperties } from "../context/PropertyContext";
import PropertyCard from "../components/PropertyCard";
import Navbar from "../components/Navbar";

export default function Search() {
  const { properties, fetchProperties, loading } = useProperties();
  const location = useLocation();
  const navigate = useNavigate();

  const getFiltersFromURL = () => {
    const params = new URLSearchParams(location.search);

    return {
      search: params.get("search") || params.get("query") || "",
      location: params.get("location") || "",
      category: params.get("category") || "",
      type: params.get("type") || "",
      minPrice: params.get("minPrice") || "",
      maxPrice: params.get("maxPrice") || "",
    };
  };

  const [filters, setFilters] = useState(getFiltersFromURL());

  useEffect(() => {
    setFilters(getFiltersFromURL());
  }, [location.search]);

  const updateURL = (newFilters) => {
    const params = new URLSearchParams();

    Object.entries(newFilters).forEach(([key, value]) => {
      if (value.trim() !== "") params.set(key, value);
    });

    navigate(`/search?${params.toString()}`, { replace: true });
  };

  useEffect(() => {
    updateURL(filters);
    fetchProperties(filters);
  }, [filters]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* ===================================== */}
        {/*            FILTROS LATERALES          */}
        {/* ===================================== */}

        <aside className="md:col-span-1 bg-white p-5 rounded-xl shadow-md border border-gray-200 h-fit sticky top-6">
          
          <h3 className="text-xl font-semibold mb-4">Filtros</h3>

          <div className="space-y-4">

            {/* Ubicación */}
            <div>
              <label className="text-sm font-medium text-gray-700">Ubicación</label>
              <select
                name="location"
                value={filters.location}
                onChange={handleChange}
                className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Todas</option>
                <option value="Neiva">Neiva</option>
                <option value="Pitalito">Pitalito</option>
                <option value="Garzón">Garzón</option>
                <option value="Campoalegre">Campoalegre</option>
                <option value="Other">Otra</option>
              </select>
            </div>

            {/* Categoría */}
            <div>
              <label className="text-sm font-medium text-gray-700">Categoría</label>
              <select
                name="category"
                value={filters.category}
                onChange={handleChange}
                className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Todas</option>
                <option value="rent">Renta</option>
                <option value="sale">Venta</option>
              </select>
            </div>

            {/* Tipo */}
            <div>
              <label className="text-sm font-medium text-gray-700">Tipo de propiedad</label>
              <select
                name="type"
                value={filters.type}
                onChange={handleChange}
                className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Todos</option>
                <option value="house">Casa</option>
                <option value="apartment">Apartamento</option>
                <option value="studio">Habitación / Estudio</option>
              </select>
            </div>

            {/* Precio mínimo */}
            <div>
              <label className="text-sm font-medium text-gray-700">Precio mínimo</label>
              <input
                type="number"
                name="minPrice"
                value={filters.minPrice}
                onChange={handleChange}
                className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Precio máximo */}
            <div>
              <label className="text-sm font-medium text-gray-700">Precio máximo</label>
              <input
                type="number"
                name="maxPrice"
                value={filters.maxPrice}
                onChange={handleChange}
                className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

          </div>
        </aside>

        {/* ===================================== */}
        {/*              RESULTADOS               */}
        {/* ===================================== */}

        <div className="md:col-span-3">
          <h2 className="text-2xl font-semibold mb-6">
            Resultados{filters.search ? ` para "${filters.search}"` : ""}
          </h2>

          {loading && (
            <p className="text-gray-600 text-lg">Cargando resultados...</p>
          )}

          {!loading && properties.length === 0 && (
            <p className="text-gray-500">No se encontraron propiedades.</p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {properties.map((prop) => (
              <PropertyCard key={prop._id} property={prop} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
