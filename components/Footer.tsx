import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { BRAND_NAME, WHATSAPP_URL, CONTACT_EMAIL } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 text-navy mb-6">
              <img src="/logo.png" alt={BRAND_NAME} className="h-16 w-auto" />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-navy uppercase text-sm tracking-wider mb-6">{t.footer.headers.explore}</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link to="/how-it-works" className="hover:text-gold transition-colors">{t.footer.links.howItWorks}</Link></li>
              <li><Link to="/services" className="hover:text-gold transition-colors">{t.footer.links.services}</Link></li>
              <li><Link to="/categories" className="hover:text-gold transition-colors">{t.footer.links.categories}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-navy uppercase text-sm tracking-wider mb-6">{t.footer.headers.company}</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">{t.footer.links.startSourcing}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-navy uppercase text-sm tracking-wider mb-6">{t.footer.headers.contact}</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold rtl:ml-2 rtl:mr-0" />
                <span>{CONTACT_EMAIL}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold rtl:ml-2 rtl:mr-0" />
                <span dir="ltr">+86 189 8894 9887</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gold mt-1 rtl:ml-2 rtl:mr-0" />
                <span>Guangzhou, China</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Around Global Sourcing Co., Ltd. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-400">
            <Link to="/privacy" className="hover:text-navy">{t.footer.links.privacy}</Link>
            <Link to="/terms" className="hover:text-navy">{t.footer.links.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;