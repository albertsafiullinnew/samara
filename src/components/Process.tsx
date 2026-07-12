import { PhoneCall, Search, Wrench, ShieldCheck } from 'lucide-react';

const steps = [
  {
    icon: PhoneCall,
    number: '01',
    title: 'Заявка',
    description: 'Оставляете заявку на сайте или звоните. Уточняем проблему и удобное время за 2 минуты.',
    time: '2 мин',
  },
  {
    icon: Search,
    number: '02',
    title: 'Диагностика',
    description: 'Мастер приезжает в течение 45 минут, проводит бесплатную диагностику и называет точную цену.',
    time: '45 мин',
  },
  {
    icon: Wrench,
    number: '03',
    title: 'Ремонт',
    description: 'Согласовываем стоимость, мастер чинит на месте. 90% проблем решаются за один визит.',
    time: '30—90 мин',
  },
  {
    icon: ShieldCheck,
    number: '04',
    title: 'Гарантия',
    description: 'Проверяем результат вместе. Выдаём гарантийный талон до 2 лет. Оплата только за результат.',
    time: 'Гарантия 2 года',
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-24">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-accent-300 font-500">
            Как мы работаем
          </span>
          <h2 className="font-display font-700 text-3xl sm:text-4xl lg:text-5xl text-white text-balance">
            От заявки до результата — <span className="gradient-text">4 простых шага</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-px bg-gradient-to-r from-accent-400/30 to-transparent" />
              )}
              <div className="relative glass-card p-6 hover:border-accent-400/20 transition-all group">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-accent-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <step.icon className="w-7 h-7 text-accent-400" />
                  </div>
                  <span className="font-display font-700 text-3xl text-white/10 group-hover:text-white/20 transition-colors">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display font-600 text-lg text-white mb-2">{step.title}</h3>
                <p className="text-sm text-ink-300 leading-relaxed mb-4">{step.description}</p>
                <span className="inline-block px-3 py-1 rounded-full bg-white/5 text-xs font-500 text-accent-300">
                  {step.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
