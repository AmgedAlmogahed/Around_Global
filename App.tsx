import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import StartSourcing from './pages/StartSourcing';
import HowItWorks from './pages/HowItWorks';
import Services from './pages/Services';
import Categories from './pages/Categories';
import CategoryDetail from './pages/CategoryDetail';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import { LanguageProvider } from './contexts/LanguageContext';

const ScrollHandler = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <HashRouter>
      <LanguageProvider>
        <ScrollHandler />
        <div className="min-h-screen bg-white flex flex-col justify-between">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/services" element={<Services />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/categories/:id" element={<CategoryDetail />} />
              <Route path="/start-sourcing" element={<StartSourcing />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </HashRouter>
  );
}

export default App;