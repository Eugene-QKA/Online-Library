import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import libraryBg from "../assets/art-room-wallpaper_1134901-220222.avif";
import UseInViewAnimation from "../Component/UseInViewAnimation";

export default function Library() {
  const [books, setBooks] = useState({ featuredBooks: [], newArrivals: [] });

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/books/") // fetch from your Laravel API
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error("Error fetching:", err));
  }, []);

  const BookCard = ({ book, idx }) => (
    <UseInViewAnimation
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden flex flex-col"
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { delay: idx * 0.2, duration: 0.6 } },
      }}
    >
      {book.cover_url ? (
        <img src={book.cover_url} alt={book.title} className="w-full h-72 object-cover" />
      ) : (
        <div className="w-full h-72 flex items-center justify-center bg-gray-200 text-gray-500">
          No Cover
        </div>
      )}
      <div className="p-6 flex flex-col justify-between flex-grow">
        <div>
          <h3 className="text-xl font-semibold mb-1">{book.title}</h3>
          <p className="text-gray-600 mb-2">{book.author}</p>
          <p className="text-gray-700 text-sm">{book.description}</p>
        </div>
        {book.external_link && (
          <a
            href={book.external_link}  // <- uses database URL
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 w-full py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg font-semibold hover:from-purple-500 hover:to-indigo-500 transition text-center block"
          >
            Read Book
          </a>
        )}
      </div>
    </UseInViewAnimation>
  );

  return (
    <div className="bg-gray-50 text-gray-900 scroll-smooth">
      {/* Hero Section */}
      <header
        className="relative h-[65vh] flex flex-col justify-center items-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${libraryBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30"></div>
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-bold relative z-10 text-center text-white drop-shadow-lg"
        >
          Library
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-lg md:text-xl mt-4 relative z-10 max-w-3xl text-center text-white drop-shadow-md"
        >
          Explore our Featured Books and New Arrivals
        </motion.p>
      </header>

      {/* Featured Books */}
      <section className="py-20 px-6 text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold mb-10"
        >
          Featured Books
        </motion.h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-16">
          {books.featuredBooks.map((book, index) => (
            <BookCard key={book.id} book={book} idx={index} />
          ))}
        </div>

        {/* New Arrivals */}
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold mb-10"
        >
          New Arrivals
        </motion.h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-16">
          {books.newArrivals.map((book, index) => (
            <BookCard key={book.id} book={book} idx={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
