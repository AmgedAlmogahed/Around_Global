import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_NAME, NAVIGATION_LINKS, WHATSAPP_URL } from '../constants';
import Button from './Button';
import { useLanguage } from '../contexts/LanguageContext';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const isCurrent = (path: string) => location.pathname === `/${path}`;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${isScrolled
        ? 'bg-navy/90 backdrop-blur-md border-white/10 py-4 shadow-2xl'
        : 'bg-transparent border-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-between">
        {/* Logo Area */}
        <Link to="/" className="flex items-center gap-3 text-white group cursor-pointer">
          <img src="/logo.png" alt={BRAND_NAME} className="h-20 w-auto brightness-0 invert" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <Link
            to="/"
            className="text-xs font-medium text-gray-300 hover:text-white transition-colors uppercase tracking-[0.2em]"
          >
            {t.nav.home}
          </Link>

          {NAVIGATION_LINKS.map((link) => (
            <Link
              key={link.nameKey}
              to={`/${link.href}`}
              className={`text-xs font-medium transition-colors uppercase tracking-[0.2em] ${isCurrent(link.href) ? 'text-white border-b border-gold pb-1' : 'text-gray-300 hover:text-white'}`}
            >
              {/* @ts-ignore */}
              {t.nav[link.nameKey]}
            </Link>
          ))}

          <button
            onClick={toggleLanguage}
            className="text-white hover:text-gold font-bold text-xs uppercase tracking-wider"
          >
            {language === 'en' ? 'AR' : 'EN'}
          </button>

          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="primary" className="py-2.5 px-6 text-xs bg-white text-navy hover:bg-gold hover:text-white border-0">
              {t.nav.cta}
            </Button>
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={toggleLanguage}
            className="text-white hover:text-gold font-bold text-xs uppercase tracking-wider"
          >
            {language === 'en' ? 'AR' : 'EN'}
          </button>
          <button
            className="text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-navy border-t border-white/10 p-8 flex flex-col gap-6 shadow-2xl h-screen">
          <Link
            to="/"
            className="text-white text-2xl font-light hover:text-gold transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {t.nav.home}
          </Link>
          {NAVIGATION_LINKS.map((link) => (
            <Link
              key={link.nameKey}
              to={`/${link.href}`}
              className="text-white text-2xl font-light hover:text-gold transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {/* @ts-ignore */}
              {t.nav[link.nameKey]}
            </Link>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Button variant="primary" className="w-full mt-8">
              {t.nav.mobileCta}
            </Button>
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;