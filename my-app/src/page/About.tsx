import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen pt-28 px-6 flex flex-col justify-center items-center bg-gradient-to-br from-blue-500 to-indigo-700 text-white">

      {/* Main Heading Animation */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl font-extrabold mb-6"
      >
        About Us
      </motion.h1>

      {/* About Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="max-w-3xl text-center text-lg leading-relaxed mb-10"
      >
        We are committed to delivering the best digital solutions. Our mission is to
        provide high-quality services, build long-lasting relationships, and help
        businesses grow with modern technology.
      </motion.p>

      {/* Our Vision Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="bg-white/20 backdrop-blur-md rounded-xl p-6 max-w-xl w-full border border-white/30 shadow-lg"
      >
        <h2 className="text-2xl font-semibold mb-3">
          Our Vision
        </h2>
        <p className="opacity-90">
          To empower people and businesses through innovation and technology.
        </p>
      </motion.div>

    </div>
  );
}
