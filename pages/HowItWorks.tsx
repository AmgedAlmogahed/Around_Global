import React from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { WHATSAPP_URL } from '../constants';

const HowItWorks: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <Section background="navy">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            {t.howItWorks.title}
          </h1>
          <p className="text-xl text-gold font-mono mb-6">
            {t.howItWorks.subtitle}
          </p>
          <p className="text-lg text-gray-300 font-light max-w-2xl">
            {t.howItWorks.intro}
          </p>
        </div>
      </Section>

      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-0">
            {t.howItWorks.steps.map((step, idx) => (
              <div key={idx} className="flex gap-8 md:gap-16 pb-16 last:pb-0 border-l border-gray-200 pl-8 md:pl-16 relative">
                {/* Timeline Dot */}
                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-gold"></div>
                
                <div className="pt-[-6px]">
                  <span className="text-gray-300 font-bold text-5xl md:text-7xl absolute -left-4 md:-left-8 -top-4 md:-top-8 opacity-20 select-none">
                    0{idx + 1}
                  </span>
                  <h3 className="text-2xl font-bold text-navy mb-4 relative z-10">{step.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed relative z-10">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 pt-10 border-t border-gray-100 text-center">
             <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
               <Button variant="primary">{t.howItWorks.cta}</Button>
             </a>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default HowItWorks;