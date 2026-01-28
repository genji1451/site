import React from 'react';
import { Phone, Mail } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Process from './components/Process';
import Footer from './components/Footer';

const ReviewCard = ({ name, role, text }: { name: string, role: string, text: string }) => (
  <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
    <div className="flex text-secondary mb-4">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <p className="text-gray-600 mb-6 italic">"{text}"</p>
    <div>
      <h4 className="font-bold text-primary">{name}</h4>
      <span className="text-sm text-gray-500">{role}</span>
    </div>
  </div>
);

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Process />
        
        {/* Reviews Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <h2 className="text-3xl font-bold text-center text-primary mb-16">Отзывы клиентов</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <ReviewCard 
                name="Алексей Смирнов" 
                role="Предприниматель" 
                text="Обратился в ЭПОС для оценки ущерба после аварии. Ребята быстро выехали на место и подготовили подробный отчет. Спасибо!" 
              />
              <ReviewCard 
                name="Елена Филатова" 
                role="Юрист" 
                text="Сотрудничаем уже более года. Экспертизы всегда точны и подкреплены доказательствами. Рекомендую как надежного партнера." 
              />
              <ReviewCard 
                name="Сергей Егоров" 
                role="Частное лицо" 
                text="Профессиональный подход и высокая квалификация экспертов. Заключение было подготовлено в срок и соответствовало всем требованиям." 
              />
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contacts" className="py-20 bg-slate-50">
          <div className="container mx-auto px-4 md:px-8">
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
              <div className="md:w-1/2 p-8 md:p-12 bg-primary text-white">
                <h2 className="text-3xl font-bold mb-6">Свяжитесь с нами</h2>
                <p className="text-slate-300 mb-8 leading-relaxed">
                  Оставьте заявку на бесплатную консультацию. Наш специалист свяжется с вами в течение 15 минут.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center mr-4">
                      <Phone size={18} className="text-secondary" />
                    </div>
                    <span>+7 (915) 106-73-54</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center mr-4">
                      <Mail size={18} className="text-secondary" />
                    </div>
                    <span>info@epos-expert.ru</span>
                  </div>
                </div>
              </div>
              
              <div className="md:w-1/2 p-8 md:p-12">
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ваше имя</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Иван Иванов" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Телефон</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="+7 (___) ___-__-__" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Тип экспертизы</label>
                    <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all">
                      <option>Выберите услугу</option>
                      <option>Строительная экспертиза</option>
                      <option>Автотехническая экспертиза</option>
                      <option>Почерковедческая экспертиза</option>
                      <option>Другое</option>
                    </select>
                  </div>
                  <button className="w-full bg-secondary hover:bg-secondary-dark text-white font-bold py-4 rounded-lg shadow-lg transition-all mt-4">
                    Отправить заявку
                  </button>
                  <p className="text-[10px] text-gray-400 text-center mt-4">
                    Нажимая на кнопку, вы соглашаетесь с политикой конфиденциальности и даете согласие на обработку персональных данных.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
