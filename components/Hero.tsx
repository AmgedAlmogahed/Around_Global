import React from 'react';
import Button from './Button';
import Section from './Section';
import { ArrowRight, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { WHATSAPP_URL } from '../constants';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative bg-[#1A2C42] min-h-screen flex items-center pt-20 overflow-hidden">
      
      {/* Abstract Background - Subtle Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A2C42] via-[#142233] to-[#0f1926]"></div>
      
      {/* Abstract Geometry - The "Around" System */}
      <div className="absolute -right-[10%] rtl:-left-[10%] rtl:right-auto md:right-0 md:rtl:left-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-20 pointer-events-none">
        {/* Ring 1 */}
        <div className="absolute inset-0 border border-white/20 rounded-full animate-spin-slow"></div>
        {/* Ring 2 */}
        <div className="absolute inset-[100px] border border-white/10 rounded-full animate-spin-reverse-slow"></div>
        {/* Ring 3 */}
        <div className="absolute inset-[200px] border border-gold/20 rounded-full animate-spin-slow" style={{ animationDuration: '30s' }}></div>
        {/* Grid Overlay on Geometry */}
        <div className="absolute inset-0 opacity-10" 
             style={{ 
               backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', 
               backgroundSize: '40px 40px' 
             }}>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-8 space-y-10">
            {/* Status Pill */}
            <div className="animate-fade-up opacity-0 inline-flex items-center gap-3 px-4 py-2 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
              </span>
              <span className="text-gray-300 text-xs font-medium tracking-[0.2em] uppercase">{t.hero.status}</span>
            </div>
            
            {/* Headlines */}
            <div className="space-y-2">
              <h1 className="animate-fade-up delay-100 opacity-0 text-6xl md:text-8xl font-bold leading-[0.9] tracking-tighter text-white">
                {t.hero.title} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">{t.hero.titleSuffix}</span>
              </h1>
            </div>
            
            <p className="animate-fade-up delay-200 opacity-0 text-lg md:text-xl text-gray-400 max-w-xl leading-relaxed font-light border-s border-gold ps-6">
              {t.hero.description}
            </p>
            
            {/* Actions */}
            <div className="animate-fade-up delay-300 opacity-0 flex flex-col sm:flex-row gap-6 pt-6">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <Button variant="primary" className="group">
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="ms-2 h-4 w-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180 transition-transform" />
                </Button>
              </a>
              <Link to="/how-it-works">
                <Button 
                  className="text-white hover:text-gold transition-colors px-0 underline-offset-8 hover:underline uppercase text-xs tracking-widest"
                >
                  {t.hero.ctaSecondary}
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Side - Functional/Data Aesthetic */}
          <div className="hidden lg:block lg:col-span-4 relative animate-fade-up delay-300 opacity-0">
             <div className="bg-white/5 backdrop-blur-md border-t border-white/10 p-8">
                <div className="flex justify-between items-center mb-8">
                   <Globe className="text-gold h-6 w-6" strokeWidth={1} />
                   <span className="text-xs font-mono text-gray-500">{t.hero.data.header}</span>
                </div>
                <div className="space-y-6">
                   {t.hero.data.items.map((item, i) => (
                     <div key={i} className="group">
                       <div className="flex justify-between text-xs uppercase tracking-wider text-gray-400 mb-2">
                         <span>{item.label}</span>
                         <span className="text-white">{item.status}</span>
                       </div>
                       <div className="h-1 bg-white/10 w-full overflow-hidden">
                         <div className="h-full bg-gold w-0 group-hover:w-full transition-all duration-1000 ease-out rtl:origin-right" style={{ width: item.val === '100%' ? '100%' : '85%' }}></div>
                       </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;