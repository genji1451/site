import { Scale, Building2, Briefcase, FileSearch, Gavel, Shield } from 'lucide-react';

const services = [
  {
    title: "Защита прав и интересов граждан",
    description:
      "Мы отстаиваем ваши законные права в сложных жизненных ситуациях: от анализа перспектив дела до полного представительства в суде и государственных органах.",
    icon: <Scale className="w-8 h-8" />,
    points: [
      "Пенсионные споры",
      "Земельные и имущественные споры",
      "Жилищные споры",
      "Семейные и наследственные дела",
      "Защита прав потребителей и трудовые споры",
      "Споры, связанные с ДТП",
    ],
  },
  {
    title: "Корпоративное право и защита бизнеса",
    description:
      "Обеспечиваем юридическую безопасность компании: разрешаем споры с контрагентами и отстаиваем интересы бизнеса в корпоративных конфликтах.",
    icon: <Building2 className="w-8 h-8" />,
    points: [
      "Корпоративные споры между участниками/акционерами",
      "Оспаривание решений органов управления",
      "Оспаривание актов и действий органов власти",
      "Споры по договорам: взыскание задолженности и убытков",
      "Антимонопольные споры и защита деловой репутации",
    ],
  },
  {
    title: "Комплексное юридическое сопровождение",
    description:
      "Становимся вашим внешним юридическим отделом и закрываем полный цикл правовой поддержки: от регистрации до реорганизации или ликвидации.",
    icon: <Briefcase className="w-8 h-8" />,
    points: [
      "Регистрация, реорганизация и ликвидация юрлиц и ИП",
      "Консультационное сопровождение деятельности",
      "Разработка и правовая экспертиза договоров и внутренних документов",
      "Правовой аудит (due diligence) компаний и сделок",
    ],
  },
  {
    title: "Судебно-экспертная практика",
    description:
      "Готовим доказательную базу и экспертные заключения, которые усиливают позицию в досудебных переговорах и в судебном процессе.",
    icon: <FileSearch className="w-8 h-8" />,
    points: [
      "Досудебные заключения специалиста и рецензии",
      "Судебные экспертизы: строительно-техническая, землеустроительная, оценочная, автотехническая, трасологическая, почерковедческая и другие",
      "Правовая и техническая экспертиза документов, проектов и договоров",
      "Сопровождение сделок с недвижимостью и бизнесом",
    ],
  },
  {
    title: "Судебное представительство и исполнение",
    description:
      "Сопровождаем клиента на всех этапах: от претензионной работы и иска до контроля фактического исполнения судебного решения.",
    icon: <Gavel className="w-8 h-8" />,
    points: [
      "Представительство в судах всех инстанций",
      "Ведение дел в порядке административного судопроизводства",
      "Сопровождение исполнительного производства",
      "Обжалование действий/бездействия судебных приставов",
    ],
  },
  {
    title: "Специализированная правовая помощь",
    description:
      "Помогаем в нестандартных и узкоспециализированных вопросах, подбирая индивидуальную стратегию под вашу задачу.",
    icon: <Shield className="w-8 h-8" />,
    points: [
      "Налоговое право и споры с ИФНС",
      "Таможенное право и ВЭД",
      "Банкротство физических и юридических лиц",
      "Защита интеллектуальной собственности",
      "Иные виды юридической помощи по запросу",
    ],
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Наши услуги</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-slate-600 max-w-4xl mx-auto">
            Мы строим долгосрочные отношения, основанные на доверии, и оказываем услуги полного цикла для частных лиц и бизнеса любого масштаба.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <article key={index} className="group p-8 border border-slate-200 rounded-2xl bg-white hover:shadow-2xl hover:border-secondary transition-all duration-300">
              <div className="mb-6 p-4 w-fit bg-slate-100 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3 leading-tight">{service.title}</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">{service.description}</p>
              <ul className="space-y-2 text-sm text-slate-700">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
