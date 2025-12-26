import React, { useState } from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import { useLanguage } from '../contexts/LanguageContext';
import { CATEGORY_IDS } from '../constants';
import { Check } from 'lucide-react';

const StartSourcing: React.FC = () => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo(0,0);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-navy">
        <div className="text-center p-8 max-w-lg">
          <div className="bg-gold w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <Check className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">{t.startSourcing.success}</h2>
          <p className="text-gray-300">{t.startSourcing.afterSubmit}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Section background="navy">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            {t.startSourcing.title}
          </h1>
          <p className="text-xl text-gray-300 font-light">
            {t.startSourcing.subtitle}
          </p>
        </div>
      </Section>

      <Section background="white">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4 space-y-8">
             <div className="bg-gray-50 p-8 border-t-4 border-gold">
               <h3 className="text-navy font-bold text-lg mb-4">What happens next?</h3>
               <p className="text-gray-600 text-sm leading-relaxed mb-4">
                 {t.startSourcing.afterSubmit}
               </p>
               <ul className="space-y-3 text-sm text-gray-500">
                 <li className="flex items-center gap-2"><Check className="h-4 w-4 text-gold" /> Confidentiality Assured</li>
                 <li className="flex items-center gap-2"><Check className="h-4 w-4 text-gold" /> No Upfront Cost for Analysis</li>
               </ul>
             </div>
          </div>

          <div className="lg:col-span-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">{t.startSourcing.form.name}</label>
                  <input required type="text" className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 focus:border-gold focus:outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">{t.startSourcing.form.email}</label>
                  <input required type="text" className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 focus:border-gold focus:outline-none transition-colors" />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">{t.startSourcing.form.category}</label>
                  <select className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 focus:border-gold focus:outline-none transition-colors">
                    {CATEGORY_IDS.map(id => (
                      // @ts-ignore
                      <option key={id} value={id}>{t.categories.list[id].name}</option>
                    ))}
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy uppercase tracking-wider">{t.startSourcing.form.stage}</label>
                  <select className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 focus:border-gold focus:outline-none transition-colors">
                    <option value="idea">{t.startSourcing.form.stages.idea}</option>
                    <option value="selling">{t.startSourcing.form.stages.selling}</option>
                    <option value="scaling">{t.startSourcing.form.stages.scaling}</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-navy uppercase tracking-wider">{t.startSourcing.form.desc}</label>
                <textarea required rows={4} className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 focus:border-gold focus:outline-none transition-colors"></textarea>
              </div>

              <Button variant="primary" type="submit" className="w-full md:w-auto">
                {t.startSourcing.form.submit}
              </Button>
            </form>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default StartSourcing;