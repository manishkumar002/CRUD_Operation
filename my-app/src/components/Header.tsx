import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
const Header: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);
  const navigate = useNavigate();

  // Logout Handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50 font_family">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600 flex items-center space-x-2">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKk4AiaEv-9WcaGsw11Jrm8Jre_sD4XLs8Yw&s"
            alt="Logo"
            style={{ height: "50px" }}
          />
          <span>MyBrand</span>
        </h1>


        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-8 text-gray-700 font-medium">
          <Link to="/content" className="hover:text-blue-600">Home</Link>
          <Link to="/service" className="hover:text-blue-600">Services</Link>
          <Link to="/about" className="hover:text-blue-600">About</Link>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition"
          >
            Logout
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg p-4 space-y-4">
          <Link to="/content" className="block text-gray-800 font-medium">Home</Link>
          <Link to="/service" className="block text-gray-800 font-medium">Services</Link>
          <Link to="/about" className="block text-gray-800 font-medium">About</Link>

          <button
            onClick={handleLogout}
            className="bg-blue-600 w-full text-white px-4 py-2 rounded-full"
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
