// src/pages/Homepage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Homepage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-slate-800 font-inter">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-blue-600">
            SafeTravel
          </a>
          <div className="hidden lg:flex items-center space-x-8">
            <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">Platform</a>
            <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">Solutions</a>
            <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">Resources</a>
            <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">About Us</a>
          </div>
          <button
            onClick={() => navigate("/register")}
            className="hidden lg:inline-block bg-blue-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-blue-700 transition-transform transform hover:scale-105"
          >
            Get Started
          </button>
          <button className="lg:hidden text-slate-800">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"/>
            </svg>
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        className="hero-section text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1528543606781-2f6e6857f318?q=80&w=2865&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-6 py-24 md:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
            The Ultimate Platform for Tourist Safety & Peace of Mind
          </h1>
          <p className="text-lg md:text-xl text-slate-200 max-w-3xl mx-auto mb-8">
            A cloud-based platform empowering travelers with real-time alerts,
            location tracking, and instant emergency assistance.
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => navigate("/register")}
              className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition-transform transform hover:scale-105"
            >
              Register Your Trip
            </button>
            <a
              href="#"
              className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-slate-100 transition-transform transform hover:scale-105"
            >
              Watch How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-12 bg-slate-50">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">
            Trusted by leading travel and tech companies worldwide
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
            <img src="https://placehold.co/120x40/slate/ffffff?text=TravelCo&font=inter" alt="TravelCo Logo" className="h-8 opacity-60"/>
            <img src="https://placehold.co/120x40/slate/ffffff?text=ExploreMore&font=inter" alt="ExploreMore Logo" className="h-8 opacity-60"/>
            <img src="https://placehold.co/120x40/slate/ffffff?text=GlobalTours&font=inter" alt="GlobalTours Logo" className="h-8 opacity-60"/>
            <img src="https://placehold.co/120x40/slate/ffffff?text=TechVentures&font=inter" alt="TechVentures Logo" className="h-8 opacity-60"/>
            <img src="https://placehold.co/120x40/slate/ffffff?text=Wanderlust&font=inter" alt="Wanderlust Logo" className="h-8 opacity-60"/>
          </div>
        </div>
      </section>

      {/* Platform Pillars */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-3">One Platform – Endless Protection</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our integrated platform is built on three core pillars to ensure your safety.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="p-6">
              <div className="mb-4 inline-block p-4 bg-blue-100 rounded-full">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">STAY INFORMED</h3>
              <p className="text-slate-600">
                Receive real-time risk alerts about events in your vicinity.
              </p>
            </div>

            <div className="p-6">
              <div className="mb-4 inline-block p-4 bg-blue-100 rounded-full">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">ALWAYS LOCATE</h3>
              <p className="text-slate-600">
                Utilize our secure GPS tracking for peace of mind.
              </p>
            </div>

            <div className="p-6">
              <div className="mb-4 inline-block p-4 bg-blue-100 rounded-full">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">RESPOND INSTANTLY</h3>
              <p className="text-slate-600">
                One tap on panic button connects you to emergency response.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-300">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">SafeTravel</h3>
              <p className="text-slate-400">
                The complete platform for managing tourist safety and risk.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white tracking-wider uppercase mb-4">Platform</h4>
              <ul className="space-y-2">
                <li><a href="#">Risk Alerts</a></li>
                <li><a href="#">Location Tracking</a></li>
                <li><a href="#">Panic Button</a></li>
                <li><a href="#">Blockchain Log</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white tracking-wider uppercase mb-4">Solutions</h4>
              <ul className="space-y-2">
                <li><a href="#">Solo Travelers</a></li>
                <li><a href="#">Family Vacations</a></li>
                <li><a href="#">Adventure Trips</a></li>
                <li><a href="#">Corporate Travel</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white tracking-wider uppercase mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#">About Us</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Press</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p className="text-slate-400">&copy; 2025 SafeTravel Inc. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
