import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import { logout } from "../Redux/slice/AuthSlice";
import { motion, AnimatePresence } from "framer-motion";
import { resetFavorites } from "../Redux/slice/FavoriteSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(resetFavorites());
  };

  const navLinks = [
    { name: "Home", path: "/home" },
    { name: "Recipes", path: "/recipes" },
    { name: "Favorites", path: "/favorites" },
    { name: "About", path: "/about" },
  ];

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-orange-500 font-bold border-b-2 border-orange-500"
      : "text-gray-700 hover:text-orange-400 transition";

  return (
    <motion.header
      className="bg-white shadow-md fixed w-screen z-50"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6 md:px-12">
        {/* Logo */}
        <motion.div
          className="text-2xl font-bold text-orange-500 cursor-pointer"
          whileHover={{ scale: 1.1 }}
        >
          <NavLink to="/home">Recipe Finder</NavLink>
        </motion.div>

        {/* Desktop Links */}
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkClass}>
              {link.name}
            </NavLink>
          ))}

          <motion.button
            onClick={handleLogout}
            className="bg-orange-500 text-white px-4 py-1 rounded hover:bg-orange-600 transition"
            whileHover={{ scale: 1.05 }}
          >
            Logout
          </motion.button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <span className="text-2xl">&times;</span>
          ) : (
            <span className="text-2xl">&#9776;</span>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="md:hidden bg-white shadow-md py-4 px-6"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={linkClass}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </NavLink>
              ))}

              <button
                onClick={handleLogout}
                className="bg-orange-500 text-white px-4 py-1 rounded hover:bg-orange-600 transition"
              >
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
