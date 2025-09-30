import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-12 w-full">
      <div className="w-full px-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-left">
        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/library" className="hover:text-white transition">Library</Link></li>
            <li><Link to="/about" className="hover:text-white transition">About</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="mailto:chiahanweneugene@gmail.com" className="hover:text-white transition">Email: chiahanweneugene@gmail.com</a></li>
            <li><a href="tel:+601110632063" className="hover:text-white transition">Phone: +60 11-1063 2063</a></li>
            <li>Kuala Lumpur, MY</li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="bg-white p-2 rounded-full hover:bg-gray-200 transition transform hover:scale-110">
              <FaFacebookF className="text-blue-600 h-5 w-5" />
            </a>
            <a href="#" className="bg-white p-2 rounded-full hover:bg-gray-200 transition transform hover:scale-110">
              <FaInstagram className="text-pink-500 h-5 w-5" />
            </a>
            <a href="#" className="bg-white p-2 rounded-full hover:bg-gray-200 transition transform hover:scale-110">
              <FaTwitter className="text-blue-400 h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Newsletter</h3>
          <p className="text-sm mb-2">Subscribe for updates & new arrivals.</p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="p-2 rounded-l-lg w-full text-white bg-gray-800 border border-gray-700 focus:outline-none"
            />
            <button className="bg-indigo-500 text-white px-4 rounded-r-lg hover:bg-indigo-600 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700 pt-6 w-full">
        © {new Date().getFullYear()} Digital Library. All rights reserved.
      </div>
    </footer>
  );
}
