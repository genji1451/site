import { Phone, Mail, Clock } from 'lucide-react';

const Header = () => {
  return (
    <header className="w-full sticky top-0 z-50 backdrop-blur-md">
      {/* Top Bar */}
      <div className="bg-primary-dark text-slate-200 py-2 px-4 md:px-8 flex flex-col md:flex-row justify-between items-center text-sm border-b border-slate-800">
        <div className="flex items-center space-x-6">
          <div className="flex items-center">
            <Phone size={14} className="mr-2 text-secondary-light" />
            <a href="tel:+79151067354" className="hover:text-white transition-colors">+7 (915) 106-73-54</a>
          </div>
          <div className="hidden md:flex items-center">
            <Mail size={14} className="mr-2 text-secondary-light" />
            <a href="mailto:info@epos-expert.ru" className="hover:text-white transition-colors">info@epos-expert.ru</a>
          </div>
        </div>
        <div className="flex items-center space-x-6 mt-2 md:mt-0">
          <div className="flex items-center">
            <Clock size={14} className="mr-2 text-secondary-light" />
            <span>ПН-ПТ 9:00-18:00</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white/90 py-4 px-4 md:px-8 flex justify-between items-center border-b border-slate-200">
        <div className="flex items-center">
          <img
            src="/logo.png"
            alt="ЭПОС — юридическая компания"
            className="h-10 w-auto object-contain"
          />
        </div>

        <ul className="hidden lg:flex space-x-8 font-medium text-slate-600">
          <li><a href="#services" className="hover:text-primary transition-colors">Услуги</a></li>
          <li><a href="#services" className="hover:text-primary transition-colors">Гражданам</a></li>
          <li><a href="#services" className="hover:text-primary transition-colors">Бизнесу</a></li>
          <li><a href="#contacts" className="hover:text-primary transition-colors">Контакты</a></li>
        </ul>

        <div className="flex items-center space-x-4">
          <a href="#contacts" className="hidden sm:block bg-primary hover:bg-primary-light text-white px-6 py-2 rounded-md font-semibold transition-all">
            Заказать звонок
          </a>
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
