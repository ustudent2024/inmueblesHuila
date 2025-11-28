import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import LoginModal from "../modals/LoginModal";
import RegisterModal from "../modals/RegisterModal";
import CreatePropertyModal from "../modals/CreatePropertyModal";
import Logo from "../../public/logo.png";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { profile } = useUser();
  const navigate = useNavigate();

  const [openLogin, setOpenLogin] = useState(false);
  const [openRegister, setOpenRegister] = useState(false);
  const [openCreateProperty, setOpenCreateProperty] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);

  const [searchText, setSearchText] = useState("");

  const usernameToShow = profile?.username || user?.username || "Cuenta";

  const handleProfile = () => {
    setOpenDropdown(false);
    navigate("/profile");
  };

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchText.trim() !== "") {
      navigate(`/search?query=${encodeURIComponent(searchText.trim())}`);
      setSearchText("");
    }
  };

  return (
    <>
      <nav className="flex items-center justify-between px-8 py-4 bg-white/90 backdrop-blur-lg shadow-sm sticky top-0 z-30 border-b border-gray-100">
        
        {/* Logo */}
        <h1
          className="text-2xl font-bold cursor-pointer flex items-center gap-2"
          onClick={() => navigate("/")}
        >
          <img src={Logo} alt="Logo" className="h-12 object-contain" />
        </h1>

        {/* Buscador */}
        <div className="w-72">
          <input
            type="text"
            placeholder="Buscar propiedades..."
            className="w-full px-4 py-2 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none shadow-sm"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>

        {/* Dropdown de usuario */}
        <div className="relative">
          <button
            onClick={() => setOpenDropdown(!openDropdown)}
            className="cursor-pointer px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium shadow-sm transition-all"
          >
            {usernameToShow}
          </button>

          {openDropdown && (
            <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden animate-fadeIn z-20">

              {!user ? (
                <>
                  <button
                    className="cursor-pointer block w-full text-left px-5 py-3 hover:bg-gray-50 transition"
                    onClick={() => {
                      setOpenLogin(true);
                      setOpenDropdown(false);
                    }}
                  >
                    Iniciar sesión
                  </button>

                  <button
                    className="cursor-pointer block w-full text-left px-5 py-3 hover:bg-gray-50 transition"
                    onClick={() => {
                      setOpenRegister(true);
                      setOpenDropdown(false);
                    }}
                  >
                    Registrarme
                  </button>
                </>
              ) : (
                <>
                  <button
                    className="cursor-pointer block w-full text-left px-5 py-3 hover:bg-gray-50 transition"
                    onClick={handleProfile}
                  >
                    Perfil
                  </button>

                  <button
                    className=" cursor-pointer block w-full text-left px-5 py-3 hover:bg-gray-50 transition"
                    onClick={() => {
                      setOpenCreateProperty(true);
                      setOpenDropdown(false);
                    }}
                  >
                    Crear Publicación
                  </button>

                  <button
                    className="cursor-pointer block w-full text-left px-5 py-3 hover:bg-red-50 text-red-600 transition"
                    onClick={() => {
                      logout();
                      setOpenDropdown(false);
                    }}
                  >
                    Cerrar sesión
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Modales */}
      <LoginModal open={openLogin} onClose={() => setOpenLogin(false)} />
      <RegisterModal open={openRegister} onClose={() => setOpenRegister(false)} />
      <CreatePropertyModal
        open={openCreateProperty}
        onClose={() => setOpenCreateProperty(false)}
      />
    </>
  );
}
