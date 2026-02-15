import React from "react";
import Navbar from "./components/ui/Navbar";
import Footer from "./components/ui/Footer";
import Home from "./components/pages/Home";
import Dashboard from "./components/pages/Dashboard";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}