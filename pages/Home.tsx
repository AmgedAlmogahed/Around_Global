import React from 'react';
import Hero from '../components/Hero';
import Section from '../components/Section';
import Button from '../components/Button';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, LayoutGrid, Zap } from 'lucide-react';
import { CATEGORY_IDS, WHATSAPP_URL } from '../constants';

const Home: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <Hero />
      
      {/* Introduction / Problem (Kept from original but shortened) */}
      <Section background="white">
        <div className="max-w-4xl">
          <span className="text-gold text-xs font-bold uppercase tracking-widest">{t.problem.tag}</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy leading-tight tracking-tight mt-6 mb-8">
            {t.problem.title} <br/>{t.problem.titleSuffix}
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed font-light mb-12">
            {t.problem.description}
          </p>
          <Link to="/how-it-works">
            <Button variant="outline">
              {t.home.methodDesc}
            </Button>
          </Link>
        </div>
      </Section>

      {/* Services Snapshot */}
      <Section background="gray">
         <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-navy mb-4">{t.home.servicesTitle}</h2>
              <p className="text-gray-500">{t.home.servicesDesc}</p>
            </div>
            <Link to="/services" className="text-gold hover:text-navy font-bold text-sm uppercase tracking-wider flex items-center gap-2 mt-6 md:mt-0">
               {t.home.viewAll} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
         </div>
         <div className="grid md:grid-cols-3 gap-6">
            {[0, 2, 3].map((idx) => (
              <div key={idx} className="bg-white p-8 border border-gray-100 hover:shadow-lg transition-all">
                <Layers className="text-gold mb-6 h-8 w-8" strokeWidth={1} />
                <h3 className="text-xl font-bold text-navy mb-3">{t.services.list[idx].title}</h3>
                <p className="text-sm text-gray-500">{t.services.list[idx].desc}</p>
              </div>
            ))}
         </div>
      </Section>

      {/* Categories Preview */}
      <Section background="navy">
         <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">{t.home.categoriesTitle}</h2>
              <p className="text-gray-400">{t.home.categoriesDesc}</p>
            </div>
            <Link to="/categories" className="text-gold hover:text-white font-bold text-sm uppercase tracking-wider flex items-center gap-2 mt-6 md:mt-0">
               {t.home.viewAll} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
         </div>
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORY_IDS.slice(0, 4).map((id) => {
               // @ts-ignore
               const cat = t.categories.list[id];
               return (
                 <Link key={id} to={`/categories/${id}`} className="group bg-white/5 hover:bg-white/10 p-6 border border-white/10 transition-colors">
                    <LayoutGrid className="text-gold mb-4 h-6 w-6 opacity-50 group-hover:opacity-100 transition-opacity" />
                    <h3 className="text-white font-bold text-sm mb-1">{cat.name}</h3>
                 </Link>
               )
            })}
         </div>
      </Section>

      {/* Final CTA */}
      <Section background="white" className="text-center">
        <h2 className="text-4xl font-bold text-navy mb-6">{t.nav.cta}</h2>
        <p className="text-gray-500 mb-8 max-w-xl mx-auto">{t.startSourcing.intro}</p>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
           <Button variant="primary" className="px-12 py-5 text-lg">
             {t.nav.cta}
           </Button>
        </a>
      </Section>
    </>
  );
};

export default Home;