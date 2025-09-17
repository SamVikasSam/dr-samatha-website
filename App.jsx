
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Doctor from "./pages/Doctor";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <header className="bg-white shadow-md sticky top-0 z-50">
          <nav className="container mx-auto flex justify-between items-center py-4 px-6">
            <h1 className="text-xl font-bold text-pink-600">Dr. Samatha M Swamy</h1>
            <ul className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/doctor">Doctor</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
            <div className="md:hidden">
              <details>
                <summary className="px-3 py-2 border rounded">Menu</summary>
                <div className="mt-2 bg-white p-3 rounded shadow-md">
                  <ul className="flex flex-col gap-2">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/services">Services</Link></li>
                    <li><Link to="/gallery">Gallery</Link></li>
                    <li><Link to="/doctor">Doctor</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                  </ul>
                </div>
              </details>
            </div>
          </nav>
        </header>
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/doctor" element={<Doctor />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <footer className="bg-gray-100 border-t py-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Dr. Samatha M Swamy. All rights reserved.
        </footer>
      </div>
    </Router>
  );
}
