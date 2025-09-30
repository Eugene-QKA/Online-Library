import { useState, useEffect } from "react";
import { BookOpen, PlusCircle, LogOut, Pencil } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api"; // Laravel API URL

export default function Admin() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("admin_token"));
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });

  const [book, setBook] = useState({
    title: "",
    author: "",
    description: "",
    cover_url: "",
    external_link: "",
    category: "",
  });

  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [editingBook, setEditingBook] = useState(null);

  const fetchBooks = async () => {
    try {
      const res = await axios.get(`${API_URL}/books`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("admin_token")}` },
      });
      setFeaturedBooks(res.data.featuredBooks || []);
      setNewArrivals(res.data.newArrivals || []);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch books!");
    }
  };

  useEffect(() => {
    if (isLoggedIn) fetchBooks();
  }, [isLoggedIn]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/login`, loginForm);
      localStorage.setItem("admin_token", res.data.token);
      setIsLoggedIn(true);
      fetchBooks();
    } catch (err) {
      console.error(err);
      alert("Login failed! Check your credentials.");
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(`${API_URL}/logout`, {}, {
        headers: { Authorization: `Bearer ${localStorage.getItem("admin_token")}` },
      });
    } catch (err) {
      console.error("Logout error:", err);
    }
    localStorage.removeItem("admin_token");
    setIsLoggedIn(false);
    navigate("/");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBook({ ...book, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!book.title || !book.author || !book.external_link || !book.category) {
      alert("Please fill in title, author, book link, and category!");
      return;
    }

    try {
      if (editingBook) {
        const res = await axios.put(`${API_URL}/books/${editingBook.id}`, book, {
          headers: { Authorization: `Bearer ${localStorage.getItem("admin_token")}` },
        });
        const updatedBook = res.data;

        // Update the proper list
        if (updatedBook.category === "featured") {
          setFeaturedBooks(featuredBooks.map(b => b.id === updatedBook.id ? updatedBook : b));
          setNewArrivals(newArrivals.filter(b => b.id !== updatedBook.id));
        } else {
          setNewArrivals(newArrivals.map(b => b.id === updatedBook.id ? updatedBook : b));
          setFeaturedBooks(featuredBooks.filter(b => b.id !== updatedBook.id));
        }

        setEditingBook(null);
      } else {
        const res = await axios.post(`${API_URL}/books`, book, {
          headers: { Authorization: `Bearer ${localStorage.getItem("admin_token")}` },
        });

        if (book.category === "featured") {
          setFeaturedBooks([...featuredBooks, res.data]);
        } else {
          setNewArrivals([...newArrivals, res.data]);
        }
      }

      // Reset book
      setBook({
        title: "",
        author: "",
        description: "",
        cover_url: "",
        external_link: "",
        category: "",
      });

    } catch (err) {
      console.error("Save book error:", err.response?.data || err.message);
      alert("Failed to save book! Check console for details.");
    }
  };

  const handleEdit = (b) => {
    setBook(b);
    setEditingBook(b);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (b) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {
      await axios.delete(`${API_URL}/books/${b.id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("admin_token")}` },
      });

      if (b.category === "featured") {
        setFeaturedBooks(featuredBooks.filter(book => book.id !== b.id));
      } else {
        setNewArrivals(newArrivals.filter(book => book.id !== b.id));
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete book!");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow-md w-96 space-y-4">
          <h2 className="text-xl font-bold text-center">🔑 Admin Login</h2>
          <input
            type="email"
            placeholder="Email"
            value={loginForm.email}
            onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={loginForm.password}
            onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          />
          <button type="submit" className="w-full py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition">
            Login
          </button>
        </form>
      </div>
    );
  }

  const BookCard = ({ b }) => (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-xl transition">
      {b.cover_url ? (
        <img src={b.cover_url} alt={b.title} className="h-40 w-full object-cover rounded" />
      ) : (
        <div className="h-40 flex items-center justify-center bg-gray-200 rounded text-gray-500">No Cover</div>
      )}
      <h3 className="mt-2 font-semibold">{b.title}</h3>
      <p className="text-sm text-gray-600">by {b.author}</p>
      <p className="text-gray-700 text-sm mt-1">{b.description}</p>
      <div className="mt-3 flex justify-between items-center">
        <a href={b.external_link} target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:underline text-sm">🔗 Read</a>
        <div className="flex gap-3">
          <button onClick={() => handleEdit(b)} className="text-green-500 hover:text-green-700 text-sm flex items-center gap-1">
            <Pencil size={14} /> Edit
          </button>
          <button onClick={() => handleDelete(b)} className="text-red-500 hover:text-red-700 text-sm">❌ Delete</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-gradient-to-b from-indigo-600 to-purple-600 text-white p-6 flex flex-col">
        <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <BookOpen /> Library Admin
        </h1>
        <nav className="flex flex-col gap-4">
          <a href="#add" className="flex items-center gap-2 hover:text-indigo-300">
            <PlusCircle /> {editingBook ? "Edit Book" : "Add Book"}
          </a>
          <a href="#manage" className="flex items-center gap-2 hover:text-indigo-300">📚 Manage Books</a>
          <button onClick={handleLogout} className="mt-auto flex items-center gap-2 text-red-300 hover:text-red-500">
            <LogOut /> Logout
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <section id="add" className="bg-white p-6 rounded-xl shadow-md mb-10">
          <h2 className="text-xl font-semibold mb-4">{editingBook ? "✏️ Edit Book" : "➕ Add New Book"}</h2>
          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
            <input type="text" name="title" placeholder="Book Title" value={book.title} onChange={handleChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400" />
            <input type="text" name="author" placeholder="Author" value={book.author} onChange={handleChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400" />
            <textarea name="description" placeholder="Description" value={book.description} onChange={handleChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 md:col-span-2" />
            <input type="text" name="cover_url" placeholder="Cover Image URL" value={book.cover_url} onChange={handleChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400" />
            <input type="text" name="external_link" placeholder="External Link" value={book.external_link} onChange={handleChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400" />
            <select name="category" value={book.category || ""} onChange={handleChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 md:col-span-2">
              <option value="">Select Category</option>
              <option value="featured">Featured</option>
              <option value="new">New Arrival</option>
            </select>
            <button type="submit" className="mt-1 block text-center w-full py-3.5 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-lg hover:shadow-2xl hover:from-purple-500 hover:to-indigo-500 transition-all duration-300">
              {editingBook ? "Update Book" : "Add Book"}
            </button>
          </form>
        </section>

        <section id="manage">
          <h2 className="text-xl font-semibold mb-4">📖 Featured Books</h2>
          <div className="grid md:grid-cols-3 gap-6">{featuredBooks.map(b => <BookCard key={b.id} b={b} />)}</div>
          <h2 className="text-xl font-semibold mt-10 mb-4">📖 New Arrivals</h2>
          <div className="grid md:grid-cols-3 gap-6">{newArrivals.map(b => <BookCard key={b.id} b={b} />)}</div>
        </section>
      </main>
    </div>
  );
}
