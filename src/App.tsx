/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Galeria from './pages/Galeria';
import Videos from './pages/Videos';
import Agenda from './pages/Agenda';
import Filiacao from './pages/Filiacao';
import Admin from './pages/Admin';

// Smooth scroll restoration helper during route transitions and hash parameters
function ScrollRestoration() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollRestoration />
      <div className="flex flex-col min-h-screen bg-carbon-black text-ice-white selection:bg-brand-red selection:text-white">
        
        {/* Widescreen Premium Fixed Header */}
        <Header />

        {/* Dynamic page contents routing zone */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/galeria" element={<Galeria />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/filiacao" element={<Filiacao />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>

        {/* Bottom Social info contact footer */}
        <Footer />
        
      </div>
    </Router>
  );
}
