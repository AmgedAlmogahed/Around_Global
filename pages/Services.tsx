import React from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { Box, CheckCircle, Ship, PenTool, Search } from 'lucide-react';
import { WHATSAPP_URL } from '../constants';

const Services: React.FC = () => {
  const { t } = useLanguage();
  
  const icons = [Search, PenTool, CheckCircle, Ship, Box];

  return (
    <div>
      <Section background="navy">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            {t.services.title}
          </h1>
          <p className="text-xl text-gold font-mono mb-6">
            {t.services.subtitle}
          </p>
          <p className="text-lg text-gray-300 font-light max-w-2xl">
            {t.services.intro}
          </p>
        </div>
      </Section>

      <Section background="gray" className="py-0">
        <div className="space-y-6 -mt-12 relative z-10">
          {t.services.list.map((service, idx) => {
            const Icon = icons[idx];
            return (
              <div key={idx} className="bg-white p-8 md:p-12 border border-gray-100 flex flex-col md:flex-row gap-8 items-start shadow-sm hover:shadow-lg transition-shadow">
                 <div className="bg-navy/5 p-4 rounded-full text-navy">
                    <Icon className="h-8 w-8" strokeWidth={1.5} />
                 </div>
                 <div className="flex-1">
                    <h3 className="text-2xl font-bold text-navy mb-4">{service.title}</h3>
                    <p className="text-navy/70 font-medium mb-4 text-lg">{service.desc}</p>
                    <p className="text-gray-500 leading-relaxed border-l-2 border-gold pl-4">
                      {service.detail}
                    </p>
                 </div>
              </div>
            );
          })}
        </div>
        
        <div className="py-20 text-center">
           <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
             <Button variant="primary">{t.nav.cta}</Button>
           </a>
        </div>
      </Section>
    </div>
  );
};

export default Services;