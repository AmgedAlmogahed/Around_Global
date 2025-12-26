import React from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import { useLanguage } from '../contexts/LanguageContext';
import { Link, useParams, Navigate } from 'react-router-dom';
import { AlertTriangle, CheckCircle, PenTool, Package } from 'lucide-react';
import { WHATSAPP_URL } from '../constants';

const CategoryDetail: React.FC = () => {
  const { t } = useLanguage();
  const { id } = useParams<{ id: string }>();
  
  // @ts-ignore
  const category = id ? t.categories.list[id] : null;

  if (!category) {
    return <Navigate to="/categories" />;
  }

  const waLink = `${WHATSAPP_URL}?text=${encodeURIComponent(`Hi, I would like to start sourcing for: ${category.name}`)}`;

  return (
    <div>
      <Section background="navy" className="border-b border-white/10">
        <Link to="/categories" className="text-xs font-bold text-gold uppercase tracking-widest mb-4 inline-block hover:underline">
           ← {t.categories.title}
        </Link>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          {category.name}
        </h1>
        <p className="text-xl text-gray-300 font-light max-w-3xl">
          {category.desc}
        </p>
      </Section>

      <Section background="gray">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          
          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-3 mb-4 text-navy">
                 <Package className="h-6 w-6 text-gold" />
                 <h3 className="font-bold text-xl">Includes</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">{category.includes}</p>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4 text-navy">
                 <PenTool className="h-6 w-6 text-gold" />
                 <h3 className="font-bold text-xl">Customization Options</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">{category.customization}</p>
            </div>
          </div>

          <div className="space-y-12">
            <div className="bg-red-50 p-8 border border-red-100">
              <div className="flex items-center gap-3 mb-4 text-red-900">
                 <AlertTriangle className="h-6 w-6" />
                 <h3 className="font-bold text-xl">Common Challenges</h3>
              </div>
              <p className="text-red-800/70 leading-relaxed">{category.challenges}</p>
            </div>

            <div className="bg-white p-8 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4 text-navy">
                 <CheckCircle className="h-6 w-6 text-green-600" />
                 <h3 className="font-bold text-xl">The Around Standard</h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">{category.handling}</p>
              <a href={waLink} target="_blank" rel="noopener noreferrer">
                <Button variant="primary" className="w-full">
                  {t.categories.detailCta}
                </Button>
              </a>
            </div>
          </div>

        </div>
      </Section>
    </div>
  );
};

export default CategoryDetail;