import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import TouristRegister from "./pages/TouristRegister";
import TouristMap from "./pages/TouristMap";
import PanicButton from "./pages/PanicButton";
import AdminDashboard from "./pages/AdminDashboard";
import BlockchainLog from "./pages/BlockchainLog";
import Homepage from "./pages/Homepage";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="container mx-auto p-6">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/register" element={<TouristRegister />} />
            <Route path="/map" element={<TouristMap />} />
            <Route path="/panic" element={<PanicButton />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/blockchain" element={<BlockchainLog />} />
            <Route path="*" element={<div className="p-6">404 - Not Found</div>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
