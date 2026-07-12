import { Award, Users, Wrench, MapPin } from 'lucide-react';

const stats = [
  { icon: Wrench, value: '12 000+', label: 'Ремонтов выполнено', sub: 'с 2015 года' },
  { icon: Users, value: '8 400+', label: 'Довольных клиентов', sub: 'в Самаре и области' },
  { icon: Award, value: '4.9 / 5.0', label: 'Средняя оценка', sub: '847 отзывов' },
  { icon: MapPin, value: '45 мин', label: 'Среднее время выезда', sub: 'по Самаре' },
];

export default function TrustBar() {
  return (
    <section id="trust" className="relative py-20 border-y border-white/5">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="glass-card p-6 text-center hover:border-accent-400/20 transition-all group"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <s.icon className="w-6 h-6 text-accent-400" />
              </div>
              <p className="font-display font-700 text-3xl text-white mb-1">{s.value}</p>
              <p className="text-sm text-ink-200 font-500">{s.label}</p>
              <p className="text-xs text-ink-400 mt-1">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
