import React from 'react';
import Section from './Section';
import Button from './Button';
import { useLanguage } from '../contexts/LanguageContext';

const Trust: React.FC = () => {
  const { t } = useLanguage();

  return (
    <Section background="gray" className="py-32">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
         <div>
            <h2 className="text-4xl md:text-6xl font-bold text-navy leading-tight tracking-tighter mb-8">
              {t.trust.title} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-600">{t.trust.titleHighlight}</span> <br/>
              {t.trust.titleSuffix}
            </h2>
            <Button variant="primary" className="mt-4">
              {t.trust.cta}
            </Button>
         </div>

         <div className="grid gap-8">
            {t.trust.points.map((point, i) => (
              <div key={i} className="border-t border-navy/10 pt-6">
                <h4 className="text-navy font-bold text-lg mb-2">{point.title}</h4>
                <p className="text-gray-500 font-light">{point.text}</p>
              </div>
            ))}
         </div>
      </div>
    </Section>
  );
};

export default Trust;