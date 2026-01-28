import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck, Instagram, Facebook, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center mb-6">
              <ShieldCheck size={32} className="text-secondary mr-2" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight">ЭПОС</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 leading-none">Юридическая компания</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Профессиональное проведение судебных и независимых экспертиз. Гарантия качества и соблюдения законодательства РФ.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-secondary transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-secondary transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-secondary transition-colors">
                <Send size={18} />
              </a>
            </div>
          </div>

          {/* Expertises */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-secondary pl-4">Экспертизы</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-secondary transition-colors">Строительно-технические</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Землеустроительные</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Почерковедческие</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Автотехническая</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Товароведческая</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Судебная оценочная</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-secondary pl-4">Информация</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-secondary transition-colors">О компании</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Цены</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Наши сертификаты</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Отзывы клиентов</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Политика конфиденциальности</a></li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-secondary pl-4">Контакты</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-start">
                <Phone size={18} className="text-secondary mr-3 mt-1" />
                <div>
                  <a href="tel:+79151067354" className="block text-white font-bold hover:text-secondary">+7 (915) 106-73-54</a>
                  <span className="text-[12px]">ПН-ПТ 9:00-18:00</span>
                </div>
              </li>
              <li className="flex items-start">
                <Mail size={18} className="text-secondary mr-3 mt-1" />
                <a href="mailto:info@epos-expert.ru" className="hover:text-secondary">info@epos-expert.ru</a>
              </li>
              <li className="flex items-start">
                <MapPin size={18} className="text-secondary mr-3 mt-1" />
                <span>400117, г. Волгоград, ул. 8-Й Воздушной Армии, д. 33, офис 1</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <div className="flex flex-col space-y-1">
            <p>© 2026 ООО «ЭПОС». Все права защищены.</p>
            <p className="text-[10px] opacity-50">ИНН: 3443150762 | ОГРН: 1233400007015</p>
          </div>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-white transition-colors">Карта сайта</a>
            <a href="#" className="hover:text-white transition-colors">Правовая информация</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
