import React from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import { useLanguage } from '../contexts/LanguageContext';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_EMAIL } from '../constants';

const Contact: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="pt-20">
      <Section background="navy" className="min-h-[50vh] flex items-center">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            {t.contact.title}
          </h1>
          <p className="text-xl text-gray-300 font-light">
            {t.contact.subtitle}
          </p>
        </div>
      </Section>

      <Section background="white">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
             <div className="bg-gray-50 p-8 rounded-sm border-l-4 border-gold">
               <h3 className="text-navy font-bold text-xl mb-6">Around Global HQ</h3>
               <div className="space-y-6">
                 <div className="flex items-start gap-4">
                   <MapPin className="text-gold h-5 w-5 mt-1" />
                   <div>
                     <span className="block font-bold text-navy">Guangzhou Office</span>
                     <span className="text-gray-600 text-sm">Room 204, Building 3, No. 88<br/>Tianhe District, Guangzhou<br/>China</span>
                   </div>
                 </div>
                 <div className="flex items-center gap-4">
                   <Mail className="text-gold h-5 w-5" />
                   <span className="text-gray-600">{CONTACT_EMAIL}</span>
                 </div>
                 <div className="flex items-center gap-4">
                   <Phone className="text-gold h-5 w-5" />
                   <span className="text-gray-600" dir="ltr">{t.contact.info.phone}</span>
                 </div>
               </div>
             </div>
          </div>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy uppercase tracking-wider">{t.contact.form.name}</label>
                <input type="text" className="w-full bg-gray-50 border border-gray-200 p-4 focus:border-gold focus:outline-none transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy uppercase tracking-wider">{t.contact.form.email}</label>
                <input type="email" className="w-full bg-gray-50 border border-gray-200 p-4 focus:border-gold focus:outline-none transition-colors" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-navy uppercase tracking-wider">{t.contact.form.company}</label>
              <input type="text" className="w-full bg-gray-50 border border-gray-200 p-4 focus:border-gold focus:outline-none transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-navy uppercase tracking-wider">{t.contact.form.message}</label>
              <textarea rows={6} className="w-full bg-gray-50 border border-gray-200 p-4 focus:border-gold focus:outline-none transition-colors"></textarea>
            </div>
            <Button variant="primary" className="w-full">
              {t.contact.form.submit}
            </Button>
          </form>
        </div>
      </Section>
    </div>
  );
};

export default Contact;