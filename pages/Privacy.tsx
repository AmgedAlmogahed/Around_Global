import React from 'react';
import Section from '../components/Section';
import { useLanguage } from '../contexts/LanguageContext';

const Privacy: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <Section background="navy">
         <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-white mb-4">{t.legal.privacyTitle}</h1>
            <p className="text-gray-400 text-sm uppercase tracking-widest">{t.legal.lastUpdated}</p>
         </div>
      </Section>
      <Section background="white">
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-lg text-gray-600">
            <p>{t.legal.placeholder}</p>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Privacy;