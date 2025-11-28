import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Profile from "./pages/Profile";
import PropertyDetail from "./pages/PropertyDetail";
import Search from "./pages/Search";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/property/:id" element={<PropertyDetail />} />
      <Route path="/search" element={<Search />} />
    </Routes>
  );
}