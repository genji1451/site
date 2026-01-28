import React from 'react';
import { Phone, Mail, Clock, ShieldCheck } from 'lucide-react';

const Header = () => {
  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-primary text-white py-2 px-4 md:px-8 flex flex-col md:flex-row justify-between items-center text-sm">
        <div className="flex items-center space-x-6">
          <div className="flex items-center">
            <Phone size={14} className="mr-2 text-secondary" />
            <a href="tel:+79151067354" className="hover:text-secondary transition-colors">+7 (915) 106-73-54</a>
          </div>
          <div className="hidden md:flex items-center">
            <Mail size={14} className="mr-2 text-secondary" />
            <a href="mailto:info@epos-expert.ru" className="hover:text-secondary transition-colors">info@epos-expert.ru</a>
          </div>
        </div>
        <div className="flex items-center space-x-6 mt-2 md:mt-0">
          <div className="flex items-center">
            <Clock size={14} className="mr-2 text-secondary" />
            <span>ПН-ПТ 9:00-18:00</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-md py-4 px-4 md:px-8 flex justify-between items-center">
        <div className="flex items-center">
          <ShieldCheck size={32} className="text-primary mr-2" />
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-primary tracking-tight">ЭПОС</span>
            <span className="text-[10px] uppercase tracking-widest text-gray-500 leading-none">Юридическая компания</span>
          </div>
        </div>

        <ul className="hidden lg:flex space-x-8 font-medium text-gray-700">
          <li><a href="#about" className="hover:text-primary transition-colors">О компании</a></li>
          <li><a href="#services" className="hover:text-primary transition-colors">Экспертизы</a></li>
          <li><a href="#prices" className="hover:text-primary transition-colors">Цены</a></li>
          <li><a href="#contacts" className="hover:text-primary transition-colors">Контакты</a></li>
        </ul>

        <div className="flex items-center space-x-4">
          <button className="hidden sm:block bg-secondary hover:bg-secondary-dark text-white px-6 py-2 rounded font-semibold transition-all">
            Заказать звонок
          </button>
          <button className="lg:hidden p-2 text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
