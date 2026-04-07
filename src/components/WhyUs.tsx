import { ShieldCheck, BadgeCheck, Clock4, Users } from 'lucide-react';

const WhyUs = () => {
  const features = [
    {
      title: "Опытные эксперты",
      description: "Опыт наших специалистов более 10 лет. Все сотрудники сертифицированы и аттестованы.",
      icon: <Users className="w-10 h-10" />
    },
    {
      title: "Достоверные отчеты",
      description: "Наши заключения успешно принимаются судами. Общая сумма переоцененного имущества более 100 млн руб.",
      icon: <BadgeCheck className="w-10 h-10" />
    },
    {
      title: "Официальная аккредитация",
      description: "Имеем все необходимые лицензии и сертификаты для проведения судебных экспертиз.",
      icon: <ShieldCheck className="w-10 h-10" />
    },
    {
      title: "Оперативность",
      description: "Соблюдаем сроки проведения исследований без потери качества и точности результатов.",
      icon: <Clock4 className="w-10 h-10" />
    }
  ];

  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/3 mb-12 lg:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Почему нам доверяют?</h2>
            <p className="text-slate-300 mb-8 leading-relaxed">
              Мы гарантируем полную независимость, юридическую значимость отчетов и профессиональный подход к каждой детали.
            </p>
            <button className="bg-white text-primary hover:bg-slate-100 px-8 py-3 rounded-md font-bold transition-all">
              Узнать больше о компании
            </button>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8 lg:pl-16">
            {features.map((feature, index) => (
              <div key={index} className="flex space-x-4 p-5 rounded-2xl border border-slate-700/60 bg-primary-light/50">
                <div className="flex-shrink-0 text-secondary-light mt-1">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
