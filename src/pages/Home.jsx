import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!query.trim()) return;
    navigate(`/search/${query}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white p-10 rounded-2xl shadow-2xl max-w-xl w-full text-center"
      >
        {/* Emoji animation */}
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-6xl mb-4"
        >
          🍔🍕🍜
        </motion.div>

        {/* Heading */}
        <h1 className="text-4xl font-bold text-gray-800 mb-3">
          Recipe Finder
        </h1>

        <p className="text-gray-600 mb-6">
          Search delicious recipes from around the world 🌍
        </p>

        {/* Search Box */}
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search recipe (e.g. pasta, chicken)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleSearch}
            className="bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-600"
          >
            Search
          </motion.button>
        </div>

        {/* Quick tags */}
        <div className="mt-6 flex flex-wrap gap-2 justify-center">
          {["Pizza", "Burger", "Pasta", "Chicken", "Dessert"].map((item) => (
            <motion.span
              whileHover={{ scale: 1.1 }}
              key={item}
              onClick={() => navigate(`/search/${item}`)}
              className="cursor-pointer bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
