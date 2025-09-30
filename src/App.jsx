import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./Component/ScrollToTop";
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";

// Pages
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import Contact from "./Pages/Contact.jsx";
import Library from "./Pages/Library.jsx";
import Admin from "./Pages/Admin.jsx";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={<><Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><main className="pt-24"><Home /></main><Footer /></>}
        />
        <Route
          path="/about"
          element={<><Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><main className="pt-24"><About /></main><Footer /></>}
        />
        <Route
          path="/contact"
          element={<><Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><main className="pt-24"><Contact /></main><Footer /></>}
        />
        <Route
          path="/library"
          element={<><Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><main><Library /></main><Footer /></>}
        />
        <Route
           path="/admin" 
           element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;
