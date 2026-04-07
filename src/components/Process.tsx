import { ClipboardList, FileUp, Search, FileCheck } from 'lucide-react';

const steps = [
  {
    number: "01",
    title: "Заявка",
    description: "Оставляете заявку на сайте или по телефону. Наш менеджер консультирует вас по всем вопросам.",
    icon: <ClipboardList className="w-6 h-6" />
  },
  {
    number: "02",
    title: "Документы",
    description: "Заключаем договор. Вы предоставляете необходимые документы для проведения исследования.",
    icon: <FileUp className="w-6 h-6" />
  },
  {
    number: "03",
    title: "Экспертиза",
    description: "Наши специалисты проводят выездной осмотр (если требуется) и лабораторные исследования.",
    icon: <Search className="w-6 h-6" />
  },
  {
    number: "04",
    title: "Заключение",
    description: "Вы получаете готовое экспертное заключение в 3-х экземплярах, имеющее полную юридическую силу.",
    icon: <FileCheck className="w-6 h-6" />
  }
];

const Process = () => {
  return (
    <section className="py-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Процесс работы</h2>
          <div className="w-20 h-1 bg-secondary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-0"></div>
          
          {steps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center text-center group p-6 bg-white border border-slate-200 rounded-2xl">
              <div className="w-16 h-16 border-4 border-slate-100 rounded-full flex items-center justify-center text-primary group-hover:border-secondary transition-all duration-300 shadow-sm mb-6 bg-white">
                {step.icon}
              </div>
              <div className="text-4xl font-black text-slate-100 absolute -top-4 group-hover:text-slate-200 transition-colors -z-10">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed px-4">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
