import React from 'react';
import { CheckCircle2, Award, Calendar, Users } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-24 right-0 -mr-24 -mt-16 opacity-30 pointer-events-none select-none">
        <img src="/logo%203.png" alt="" aria-hidden="true" className="w-[360px] md:w-[420px] h-auto object-contain hero-logo-dynamic" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl p-8 md:p-12 rounded-3xl border border-slate-200/70 bg-white/80 shadow-[0_12px_40px_rgba(15,23,42,0.08)]">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs md:text-sm font-semibold bg-primary text-white mb-6">
            ЭПОС: Экспертиза. Правозащита. Оценка.
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-primary mb-6 leading-tight">
            Ваша <span className="text-secondary">правовая уверенность</span> для граждан и бизнеса
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl leading-relaxed">
            ООО «ЭПОС» - это команда высококвалифицированных юристов и экспертов, предоставляющая полный спектр правовых услуг: от первичной консультации до представительства в компетентных органах и судебных инстанциях.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <button className="bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-md shadow-lg font-bold transition-all text-lg">
              Получить консультацию
            </button>
            <button className="bg-white border border-slate-300 text-primary hover:bg-slate-100 px-8 py-4 rounded-md font-bold transition-all text-lg">
              Все направления помощи
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatItem icon={<Calendar className="text-secondary" />} value="Полный цикл" label="От консультации до исполнения" />
            <StatItem icon={<CheckCircle2 className="text-secondary" />} value="Гражданам" label="Имущественные и личные споры" />
            <StatItem icon={<Award className="text-secondary" />} value="Бизнесу" label="Корпоративная и договорная защита" />
            <StatItem icon={<Users className="text-secondary" />} value="Суды РФ" label="Все инстанции и арбитраж" />
          </div>
        </div>
      </div>
    </section>
  );
};

const StatItem = ({ icon, value, label }: { icon: React.ReactNode, value: string, label: string }) => (
  <div className="flex flex-col">
    <div className="mb-2">{icon}</div>
    <span className="text-3xl font-bold text-primary">{value}</span>
    <span className="text-sm text-slate-500 font-medium">{label}</span>
  </div>
);

export default Hero;
