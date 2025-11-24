import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Reading from './pages/Reading';
import StarryBackground from './components/StarryBackground';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="relative min-h-screen flex flex-col font-sans text-white overflow-hidden selection:bg-mystic-accent selection:text-white">
        <StarryBackground />
        <Header />
        <main className="flex-grow z-10 relative container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/reading" element={<Reading />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;