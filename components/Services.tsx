import React from 'react';
import Section from './Section';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Services: React.FC = () => {
  const { t } = useLanguage();

  return (
    <Section id="services" background="white">
      <div className="max-w-3xl mb-20">
        <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6 tracking-tight">{t.services.title}</h2>
        <p className="text-navy/60 text-lg font-light">
          {t.services.description}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {t.services.items.map((service, idx) => (
          <div 
            key={idx} 
            className="group relative bg-white border border-gray-100 p-10 hover:border-navy hover:shadow-2xl transition-all duration-500 ease-out"
          >
            {/* Hover Accent - logical properties don't work well on transform origin with scale-x sometimes, manual handling needed */}
            <div className="absolute top-0 left-0 rtl:right-0 rtl:left-auto w-full h-1 bg-navy transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rtl:origin-right"></div>
            
            <div className="flex justify-between items-start mb-12">
               <span className="text-gray-300 font-mono text-sm">0{idx + 1}</span>
               <ArrowUpRight className="text-navy opacity-0 -translate-x-2 translate-y-2 rtl:translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 rtl:-scale-x-100" strokeWidth={1} />
            </div>

            <h3 className="text-2xl font-bold text-navy mb-4 group-hover:translate-x-2 rtl:group-hover:-translate-x-2 transition-transform duration-300">{service.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Services;