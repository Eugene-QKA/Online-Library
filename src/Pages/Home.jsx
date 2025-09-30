import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import heroBg from "../assets/photo_6161482627857630439_x.jpg";
import UseInViewAnimation from "../Component/UseInViewAnimation";

export default function Home() {
  const navigate = useNavigate();
  const [books, setBooks] = useState({ featuredBooks: [], newArrivals: [] });

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/books")
      .then(res => res.json())
      .then(data => setBooks(data))
      .catch(err => console.error("Error fetching books:", err));
  }, []);

  const BookCard = ({ book, idx }) => (
    <UseInViewAnimation
      className="bg-white rounded-2xl shadow p-4 cursor-pointer"
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { delay: idx * 0.2, duration: 0.6 } },
      }}
      onClick={() => navigate("/library")} // navigate when user clicks the card
    >
      {book.cover_url ? (
        <img src={book.cover_url} alt={book.title} className="rounded-lg mb-4 h-64 w-full object-cover hover:scale-105 transition-transform duration-300" />
      ) : (
        <div className="h-64 flex items-center justify-center bg-gray-200 rounded text-gray-500">No Cover</div>
      )}
      <h3 className="text-xl font-semibold">{book.title}</h3>
      <p className="text-gray-600">{book.author}</p>
      <p className="text-gray-700 text-sm mt-1">{book.description}</p>
      <motion.button
        onClick={(e) => { e.stopPropagation(); navigate("/library"); }} // navigate to library on button click
        className="mt-4 block w-full py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-lg hover:shadow-2xl hover:from-purple-500 hover:to-indigo-500 transition-all duration-300"
      >
        Read Book
      </motion.button>
    </UseInViewAnimation>
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 scroll-smooth">
      {/* Hero Section */}
      <header
        id="hero"
        className="relative text-white py-32 sm:py-40 text-center -mt-8 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <motion.h1 initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1 }} className="text-5xl font-bold mb-4 relative z-10">
          Welcome to Your Digital Library
        </motion.h1>
        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 1 }} className="text-lg mb-6 relative z-10">
          Discover, read, and enjoy books anytime, anywhere.
        </motion.p>
        <motion.button
          onClick={() => navigate("/library")}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-lg hover:shadow-2xl hover:from-purple-500 hover:to-indigo-500 transition-all duration-300 relative z-10"
        >
          Explore Library
        </motion.button>
      </header>

      {/* Featured Books */}
      <section id="library" className="py-16 px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">Featured Books</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {books.featuredBooks.map((book, idx) => <BookCard key={book.id} book={book} idx={idx} />)}
        </div>
      </section>

      {/* New Arrivals */}
      <section id="new-arrivals" className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold mb-8 text-center">New Arrivals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {books.newArrivals.map((book, idx) => <BookCard key={book.id} book={book} idx={idx} />)}
        </div>
      </section>
    </div>
  );
}
