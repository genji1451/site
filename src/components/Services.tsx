import React from 'react';
import { 
  Home, 
  Settings, 
  Car, 
  PenTool, 
  FileText, 
  BarChart3, 
  Map, 
  Zap, 
  Box,
  Building2
} from 'lucide-react';

const services = [
  {
    title: "Строительно-техническая экспертиза",
    description: "Исследование зданий, сооружений и инженерных коммуникаций на соответствие нормам.",
    icon: <Building2 className="w-8 h-8" />,
    link: "#"
  },
  {
    title: "Землеустроительная экспертиза",
    description: "Определение границ земельных участков, раздел земель и установление сервитутов.",
    icon: <Map className="w-8 h-8" />,
    link: "#"
  },
  {
    title: "Почерковедческая экспертиза",
    description: "Исследование подписей, рукописных текстов для установления авторства.",
    icon: <PenTool className="w-8 h-8" />,
    link: "#"
  },
  {
    title: "Автотехническая экспертиза",
    description: "Оценка ущерба после ДТП, исследование технического состояния ТС.",
    icon: <Car className="w-8 h-8" />,
    link: "#"
  },
  {
    title: "Товароведческая экспертиза",
    description: "Оценка качества товаров, определение причин возникновения дефектов.",
    icon: <Box className="w-8 h-8" />,
    link: "#"
  },
  {
    title: "Оценочная экспертиза",
    description: "Определение рыночной стоимости недвижимости, оборудования и бизнеса.",
    icon: <BarChart3 className="w-8 h-8" />,
    link: "#"
  },
  {
    title: "Экспертиза давности документов",
    description: "Установление реального времени создания документов и подписей.",
    icon: <FileText className="w-8 h-8" />,
    link: "#"
  },
  {
    title: "Экспертиза бетона и материалов",
    description: "Лабораторные испытания прочности и качества строительных материалов.",
    icon: <Zap className="w-8 h-8" />,
    link: "#"
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Наши услуги</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Предоставляем широкий спектр экспертных услуг для физических и юридических лиц, а также по назначению суда.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group p-8 border border-gray-100 rounded-xl hover:shadow-2xl hover:border-primary transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="mb-6 p-4 bg-slate-50 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3 leading-tight">{service.title}</h3>
              <p className="text-gray-500 mb-6 text-sm flex-grow">
                {service.description}
              </p>
              <a 
                href={service.link} 
                className="text-secondary font-bold text-sm uppercase tracking-wider hover:text-primary transition-colors"
              >
                Подробнее &rarr;
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
