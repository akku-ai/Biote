import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/1.png";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About us", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Blog", path: "/blog" },
    { label: "Contact", path: "/contact" },
  ];

  const handleNav = (path) => {
    navigate(path);
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* LEFT: LOGO */}
        <div className="flex items-center cursor-pointer" onClick={() => handleNav("/")}>
          <img src={logo} alt="Logo" className="h-12 object-contain" />
        </div>

        {/* CENTER: NAV ITEMS (Desktop) */}
        <ul className="hidden md:flex items-center space-x-10 font-medium text-gray-800">
          {navItems.map((item, index) => (
            <li
              key={index}
              className={`cursor-pointer hover:text-black transition ${
                location.pathname === item.path ? "text-black font-semibold" : "text-gray-600"
              }`}
              onClick={() => handleNav(item.path)}
            >
              {item.label}
            </li>
          ))}
        </ul>

        {/* RIGHT: HAMBURGER (Mobile) */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden bg-white shadow-lg pb-4">
          <ul className="flex flex-col space-y-4 py-4 px-6 font-medium text-gray-700">
            {navItems.map((item, index) => (
              <li
                key={index}
                className="py-2 border-b border-gray-200 last:border-none"
                onClick={() => handleNav(item.path)}
              >
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
