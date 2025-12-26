import React from 'react';
import Section from './Section';
import { useLanguage } from '../contexts/LanguageContext';

const Problem: React.FC = () => {
  const { t } = useLanguage();

  return (
    <Section id="problem" background="white" className="relative">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Left: The Narrative */}
        <div className="space-y-12">
          <div className="space-y-6">
            <span className="text-gold text-xs font-bold uppercase tracking-widest">{t.problem.tag}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-navy leading-tight tracking-tight">
              {t.problem.title} <br/>{t.problem.titleSuffix}
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed font-light">
              {t.problem.description}
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-100">
            {t.problem.stats.map((stat, i) => (
              <div key={i}>
                <div className="text-4xl font-bold text-navy mb-2">{stat.val}</div>
                <div className="text-xs font-bold uppercase text-gold mb-2">{stat.label}</div>
                <div className="text-sm text-gray-400">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: The Risks (Asymmetrical List) */}
        <div className="bg-gray-50 p-10 md:p-14 lg:translate-y-12">
          <h3 className="text-navy font-bold text-xl mb-8">{t.problem.listTitle}</h3>
          <div className="space-y-8">
            {t.problem.list.map((risk, idx) => (
              <div key={idx} className="flex gap-4 group">
                <span className="text-gold font-mono text-sm mt-1">0{idx + 1}</span>
                <div>
                  <h4 className="text-navy font-bold mb-2 group-hover:text-gold transition-colors">{risk.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{risk.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </Section>
  );
};

export default Problem;