import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const books = [
  { 
    title: "Book Title 1", 
    author: "Author 1", 
    desc: "A fascinating tale about adventure and mystery.", 
    images: [
      "https://via.placeholder.com/400x500?text=Page+1",
      "https://via.placeholder.com/400x500?text=Page+2",
      "https://via.placeholder.com/400x500?text=Page+3"
    ]
  },
  { 
    title: "Book Title 2", 
    author: "Author 2", 
    desc: "Explore the depths of human emotion in this story.", 
    images: [
      "https://via.placeholder.com/400x500?text=Page+1",
      "https://via.placeholder.com/400x500?text=Page+2"
    ]
  },
];

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = books[id];
  const [pageIndex, setPageIndex] = useState(0);

  if (!book) return <p className="text-center mt-16">Book not found</p>;

  const nextPage = () => {
    if (pageIndex < book.images.length - 1) setPageIndex(pageIndex + 1);
  };

  const prevPage = () => {
    if (pageIndex > 0) setPageIndex(pageIndex - 1);
  };

  return (
    <div className="max-w-4xl mx-auto py-16 px-6">
      <button
        className="mb-6 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
      <h2 className="text-xl text-gray-600 mb-4">{book.author}</h2>
      <p className="text-gray-800 mb-6">{book.desc}</p>

      {/* Image preview */}
      <div className="flex flex-col items-center">
        <img 
          src={book.images[pageIndex]} 
          alt={`${book.title} page ${pageIndex + 1}`} 
          className="w-full md:w-2/3 h-auto object-cover rounded shadow-md"
        />
        <div className="mt-4 flex gap-4">
          <button 
            onClick={prevPage} 
            disabled={pageIndex === 0}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          >
            Previous Page
          </button>
          <button 
            onClick={nextPage} 
            disabled={pageIndex === book.images.length - 1}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          >
            Next Page
          </button>
        </div>
        <p className="mt-2 text-gray-500">
          Page {pageIndex + 1} of {book.images.length}
        </p>
      </div>
    </div>
  );
}
