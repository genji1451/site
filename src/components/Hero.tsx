import React from 'react';
import { CheckCircle2, Award, Calendar, Users, ShieldCheck } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-slate-50 py-16 md:py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 opacity-10">
        <ShieldCheck size={400} className="text-primary" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold text-primary mb-6 leading-tight">
            Судебная экспертиза <span className="text-secondary">любой сложности</span> в Москве и РФ
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl leading-relaxed">
            Юридическая компания «ЭПОС» обеспечивает профессиональный подход к проведению независимых экспертиз с 2023 года. Наши заключения успешно защищаются в судах всех уровней.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <button className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded shadow-lg font-bold transition-all text-lg">
              Получить консультацию
            </button>
            <button className="bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded font-bold transition-all text-lg">
              Наши услуги
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatItem icon={<Calendar className="text-secondary" />} value="с 2023 г." label="Работаем для вас" />
            <StatItem icon={<CheckCircle2 className="text-secondary" />} value="1000+" label="Экспертиз" />
            <StatItem icon={<Award className="text-secondary" />} value="150+" label="Выигранных дел" />
            <StatItem icon={<Users className="text-secondary" />} value="10+" label="Профильных экспертов" />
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
    <span className="text-sm text-gray-500 font-medium">{label}</span>
  </div>
);

export default Hero;
