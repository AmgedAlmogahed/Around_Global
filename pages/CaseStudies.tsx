import React from 'react';
import Section from '../components/Section';
import { useLanguage } from '../contexts/LanguageContext';
import { TrendingUp, CheckCircle, Clock } from 'lucide-react';

const CaseStudies: React.FC = () => {
  const { t } = useLanguage();
  const icons = [TrendingUp, CheckCircle, Clock];

  return (
    <div className="pt-20">
      <Section background="navy">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          {t.cases.title}
        </h1>
        <p className="text-xl text-gray-300 font-light max-w-2xl">
          {t.cases.subtitle}
        </p>
      </Section>

      <Section background="white">
        <div className="grid lg:grid-cols-3 gap-8">
          {t.cases.items.map((item, idx) => {
             const Icon = icons[idx];
             return (
               <div key={idx} className="border border-gray-100 p-8 hover:shadow-xl hover:border-gold/30 transition-all duration-300 group">
                 <div className="bg-navy/5 w-16 h-16 flex items-center justify-center rounded-full mb-8 group-hover:bg-gold group-hover:text-white transition-colors text-navy">
                    <Icon className="h-8 w-8" strokeWidth={1.5} />
                 </div>
                 <div className="text-gold font-bold text-sm uppercase tracking-wider mb-2">{item.metric}</div>
                 <h3 className="text-2xl font-bold text-navy mb-4">{item.title}</h3>
                 <p className="text-gray-600 leading-relaxed text-sm">
                   {item.desc}
                 </p>
               </div>
             );
          })}
        </div>
      </Section>
    </div>
  );
};

export default CaseStudies;