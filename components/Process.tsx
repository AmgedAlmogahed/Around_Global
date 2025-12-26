import React from 'react';
import Section from './Section';
import { useLanguage } from '../contexts/LanguageContext';

const Process: React.FC = () => {
  const { t, dir } = useLanguage();

  return (
    <Section id="process" background="navy" className="overflow-hidden">
      <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-6">
        <div>
           <span className="text-gold text-xs font-bold uppercase tracking-widest block mb-4">{t.process.tag}</span>
           <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{t.process.title}</h2>
        </div>
        <div className="hidden md:block text-gray-400 text-sm max-w-xs text-end">
          {t.process.subtitle}
        </div>
      </div>

      <div className="relative pt-8">
        {/* Animated Connecting Line */}
        <div className="hidden lg:block absolute top-[52px] left-0 w-full h-[1px] bg-white/10 z-0">
          <div 
            className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-transparent via-gold to-transparent opacity-50"
            style={{ 
              animation: dir === 'rtl' ? 'slideLeft 3s linear infinite' : 'slideRight 3s linear infinite' 
            }}
          ></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {t.process.steps.map((item, index) => (
            <div key={index} className="relative z-10 group">
              {/* Dot Indicator */}
              <div className="w-4 h-4 rounded-full bg-navy border-2 border-gold mx-auto lg:mx-0 mb-6 relative z-10 transition-transform duration-300 group-hover:scale-125">
                 <div className="absolute inset-0 bg-gold opacity-0 group-hover:opacity-100 rounded-full animate-ping"></div>
              </div>
              
              <div className="text-center lg:text-start">
                <span className="text-xs font-mono text-gold/60 mb-2 block">STEP 0{index + 1}</span>
                <h3 className="text-white font-bold text-lg mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Process;