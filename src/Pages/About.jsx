import React from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import aboutBg from "../assets/photo_6161482627857630440_y.jpg"; // new background image

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 scroll-smooth">
      
      {/* Hero Section with Parallax */}
      <header
        className="relative text-white py-24 md:py-55 text-center bg-cover bg-center bg-no-repeat -mt-24 bg-fixed"
        style={{ backgroundImage: `url(${aboutBg})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black opacity-40"></div>

        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-5xl font-bold relative z-10"
        >
          About Us
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-lg mt-4 relative z-10 max-w-2xl mx-auto"
        >
          Learn about our mission to make reading accessible for everyone, anytime and anywhere.
        </motion.p>
      </header>

      {/* Mission Section with Slide-in */}
      <section className="py-20 px-6 text-center">
        <motion.h2
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-bold mb-6"
        >
          Our Mission
        </motion.h2>
        <motion.p
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-3xl mx-auto text-gray-700 text-lg"
        >
          At Digital Library, our mission is to provide a seamless reading experience for all book lovers. 
          We aim to bridge the gap between readers and books with a modern, user-friendly platform.
        </motion.p>
      </section>

      {/* Stats Section with CountUp */}
      <section className="py-20 px-6 bg-gray-100 text-center">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow p-6"
          >
            <h3 className="text-4xl font-bold text-indigo-600">
              <CountUp end={500} duration={2} />+
            </h3>
            <p className="mt-2 text-gray-700">Books Available</p>
          </motion.div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-xl shadow p-6"
          >
            <h3 className="text-4xl font-bold text-indigo-600">
              <CountUp end={50} duration={2} />+
            </h3>
            <p className="mt-2 text-gray-700">Authors Featured</p>
          </motion.div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-xl shadow p-6"
          >
            <h3 className="text-4xl font-bold text-indigo-600">
              <CountUp end={10000} duration={2} />+
            </h3>
            <p className="mt-2 text-gray-700">Readers Served</p>
          </motion.div>
        </div>
      </section>

      {/* Team / Story Section with Slide-in */}
      <section className="py-20 px-6 text-center">
        <motion.h2
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-bold mb-12"
        >
          Our Story
        </motion.h2>
        <motion.p
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-3xl mx-auto text-gray-700 text-lg"
        >
          Digital Library was created by passionate readers who wanted to make books more accessible. 
          From classic literature to modern bestsellers, we curate collections to inspire, educate, and entertain.
        </motion.p>
      </section>
    </div>
  );
}
