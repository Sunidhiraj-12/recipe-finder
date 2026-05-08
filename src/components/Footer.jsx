import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  const navLinks = [
    { name: "Home", path: "/home" },
    { name: "Recipes", path: "/recipes" },
    { name: "Favorites", path: "/favorites" },
    { name: "About", path: "/about" },
  ];

  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row justify-between gap-8">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <motion.h1
            className="text-2xl font-bold text-orange-500 cursor-pointer"
            whileHover={{ scale: 1.1 }}
          >
            Recipe Finder
          </motion.h1>
          <p className="text-gray-400 max-w-xs">
            Find your favorite recipes, save them, and enjoy cooking with our
            curated recipe database.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-2">
          <h2 className="font-semibold text-lg mb-2">Quick Links</h2>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className="text-gray-400 hover:text-orange-500 transition"
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex flex-col gap-2">
          <h2 className="font-semibold text-lg mb-2">Follow Us</h2>
          <div className="flex gap-4 mt-2">
            <motion.a
              whileHover={{ scale: 1.2, color: "#F97316" }}
              href="#"
            >
              <FaFacebookF size={20} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, color: "#F97316" }}
              href="#"
            >
              <FaTwitter size={20} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, color: "#F97316" }}
              href="#"
            >
              <FaInstagram size={20} />
            </motion.a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-6 py-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Recipe Finder. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
