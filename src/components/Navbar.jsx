import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow-md">
      <h1 className="font-bold text-xl"> Tourist Safety</h1>
      <div className="flex gap-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/register" className="hover:underline">Register</Link>
        <Link to="/map" className="hover:underline">Map</Link>
        <Link to="/panic" className="hover:underline">Panic</Link>
        <Link to="/admin" className="hover:underline">Admin</Link>
        <Link to="/blockchain" className="hover:underline">Blockchain</Link>
      </div>
    </nav>
  );
}

export default Navbar;
