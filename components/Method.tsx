import React from 'react';
import Section from './Section';
import { CheckCircle2, Shield, Search, Handshake } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Method: React.FC = () => {
  const { t } = useLanguage();
  const icons = [Shield, Handshake, Search, CheckCircle2];

  return (
    <Section id="method" background="gray">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
        
        {/* Sticky Header */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6 tracking-tight">
              {t.method.title} <br/>{t.method.titleSuffix}
            </h2>
            <div className="h-1 w-20 bg-gold mb-8"></div>
            <p className="text-navy/60 text-lg leading-relaxed mb-8">
              {t.method.description}
            </p>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="lg:col-span-7 space-y-4">
          {t.method.steps.map((step, idx) => {
            const Icon = icons[idx];
            return (
              <div key={idx} className="bg-white p-8 md:p-10 group hover:translate-x-2 rtl:hover:-translate-x-2 transition-transform duration-300 border-s-4 border-transparent hover:border-gold shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <Icon className="h-8 w-8 text-navy group-hover:text-gold transition-colors" strokeWidth={1} />
                  <span className="text-6xl font-bold text-gray-100 group-hover:text-gray-200 transition-colors -mt-4">0{idx + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed">
                  {step.text}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </Section>
  );
};

export default Method;