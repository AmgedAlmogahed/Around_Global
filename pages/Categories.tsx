import React from 'react';
import Section from '../components/Section';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { CATEGORY_IDS, WHATSAPP_URL } from '../constants';
import { ArrowRight } from 'lucide-react';

const Categories: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <Section background="navy">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            {t.categories.title}
          </h1>
          <p className="text-xl text-gold font-mono mb-6">
            {t.categories.subtitle}
          </p>
          <p className="text-lg text-gray-300 font-light max-w-2xl">
            {t.home.categoriesDesc}
          </p>
        </div>
      </Section>

      <Section background="white">
        <div className="grid md:grid-cols-2 gap-8">
          {CATEGORY_IDS.map((id) => {
            // @ts-ignore
            const cat = t.categories.list[id];
            // Pre-fill message for better conversion
            const waLink = `${WHATSAPP_URL}?text=${encodeURIComponent(`Hi, I am interested in sourcing products in the ${cat.name} category.`)}`;

            return (
              <div key={id} className="border border-gray-200 p-8 hover:border-navy transition-colors group flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-navy">{cat.name}</h3>
                  <div className="bg-gray-50 p-2 rounded-full group-hover:bg-gold group-hover:text-white transition-colors">
                     <ArrowRight className="h-5 w-5 rtl:rotate-180" />
                  </div>
                </div>
                
                <p className="text-gray-500 mb-8 flex-grow">{cat.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {cat.tags.map((tag: string, i: number) => (
                    <span key={i} className="text-xs font-bold uppercase tracking-wider bg-gray-50 text-navy px-3 py-1">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Link to={`/categories/${id}`} className="inline-block w-full">
                    <button className="w-full py-4 border-2 border-gray-200 text-gray-600 font-bold uppercase text-xs tracking-widest hover:border-navy hover:text-navy transition-colors">
                      View Details
                    </button>
                  </Link>
                   <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-block w-full">
                    <button className="w-full py-4 border-2 border-navy bg-navy text-white font-bold uppercase text-xs tracking-widest hover:bg-gold hover:border-gold transition-colors">
                      {t.categories.cta}
                    </button>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
};

export default Categories;