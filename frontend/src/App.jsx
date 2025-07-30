import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import SignalAnalysis from "./pages/SignalAnalysis";
import ImageAnalysis from "./pages/ImageAnalysis";
import History from "./pages/History";

function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <header className="bg-blue-900 text-white p-4 flex justify-between">
          <h1 className="text-xl font-semibold">ECG Analyzer</h1>
          <nav className="space-x-4">
            <Link to="/">Home</Link>
            <Link to="/signal">Signal Analysis</Link>
            <Link to="/image">Image Analysis</Link>
            <Link to="/history">History</Link>
          </nav>
        </header>

        <main className="flex-grow p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signal" element={<SignalAnalysis />} />
            <Route path="/image" element={<ImageAnalysis />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>

        <footer className="bg-gray-800 text-white text-center p-2">
          © 2025 ECG Analyzer | Contact: support@ecganalyzer.com
        </footer>
      </div>
    </>
  );
}

export default App;
