import React, { useState } from "react";
import { motion } from "framer-motion";

const About = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Store in localStorage for demo
    const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
    feedbacks.push({ ...formData, date: new Date().toISOString() });
    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

    setSuccess(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 to-yellow-100 flex flex-col items-center px-4 py-12">
      
      {/* Header with animation */}
      <motion.h1
        className="text-5xl font-bold text-orange-500 mb-8 text-center"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        About Recipe Finder 🍲
      </motion.h1>

      {/* About Content */}
      <motion.div
        className="max-w-4xl bg-white rounded-2xl shadow-xl p-8 mb-12"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-gray-700 text-lg mb-4">
          <strong>Recipe Finder</strong> helps you discover recipes from around the world. 
          Search, watch video tutorials, and save your favorites!
        </p>

        <h2 className="text-2xl font-semibold text-orange-400 mb-2 mt-6">🚀 Features</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Search recipes by name</li>
          <li>View detailed instructions</li>
          <li>Watch cooking videos</li>
          <li>Save favorite recipes</li>
          <li>Secure login & signup</li>
        </ul>

        <h2 className="text-2xl font-semibold text-orange-400 mb-2 mt-6">🛠 Tech Stack</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>React.js</li>
          <li>Redux Toolkit</li>
          <li>React Router</li>
          <li>Tailwind CSS</li>
          <li>TheMealDB API</li>
        </ul>
      </motion.div>

      {/* Contact Form */}
      <motion.div
        className="max-w-md w-full bg-white rounded-2xl shadow-xl p-6"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl font-bold text-orange-500 mb-6 text-center">
          Contact / Feedback 📩
        </h2>

        {success && (
          <p className="text-green-500 mb-4 text-center">
            Feedback submitted successfully!
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border p-2 rounded outline-orange-400"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-2 rounded outline-orange-400"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full border p-2 rounded outline-orange-400"
            rows={4}
            required
          ></textarea>

          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition"
          >
            Send Feedback
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default About;
