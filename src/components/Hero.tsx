import { useEffect, useState } from 'react';
import { PhoneCall, ShieldCheck, Clock, ChevronDown, Zap, Star } from 'lucide-react';

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="relative max-w-7xl mx-auto section-padding w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7 space-y-8">
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              <span className="text-sm text-ink-200">Мастер свободен — приедет через 45 минут</span>
            </div>

            <h1
              className={`font-display font-700 text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-white text-balance ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: '0.1s' }}
            >
              Компьютерный мастер
              <br />
              <span className="gradient-text">с выездом на дом</span>
              <br />
              в Самаре
            </h1>

            <p
              className={`text-lg text-ink-300 max-w-xl leading-relaxed ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: '0.2s' }}
            >
              Ремонт, настройка и обслуживание ПК и ноутбуков. Честная цена
              до начала работ, гарантия до 2 лет. Оплата только за результат.
            </p>

            <div
              className={`flex flex-wrap gap-4 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: '0.3s' }}
            >
              <a
                href="#contact-form"
                className="group px-7 py-4 rounded-2xl bg-accent-500 hover:bg-accent-400 text-white font-600 text-base transition-all shadow-xl shadow-accent-500/30 hover:shadow-accent-400/40 hover:-translate-y-0.5 flex items-center gap-2.5"
              >
                <Zap className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Вызвать мастера
              </a>
              <a
                href="tel:+79270561495"
                className="px-7 py-4 rounded-2xl glass hover:bg-white/10 text-white font-600 text-base transition-all flex items-center gap-2.5"
              >
                <PhoneCall className="w-5 h-5 text-accent-400" />
                +7 927 056-14-95
              </a>
            </div>

            <div
              className={`flex flex-wrap items-center gap-6 pt-2 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: '0.4s' }}
            >
              <div className="flex items-center gap-2 text-sm text-ink-300">
                <ShieldCheck className="w-5 h-5 text-accent-400" />
                Гарантия до 2 лет
              </div>
              <div className="flex items-center gap-2 text-sm text-ink-300">
                <Clock className="w-5 h-5 text-accent-400" />
                Выезд за 45 минут
              </div>
              <div className="flex items-center gap-2 text-sm text-ink-300">
                <Star className="w-5 h-5 text-accent-400" />
                4.9 — 847 отзывов
              </div>
            </div>
          </div>

          {/* Right: floating card */}
          <div className="lg:col-span-5">
            <div
              className={`relative ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: '0.3s' }}
            >
              <div className="glass-card p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-ink-400">Сегодня свободно</p>
                    <p className="font-display font-600 text-2xl text-white">3 слота</p>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-accent-500/20 flex items-center justify-center">
                    <Clock className="w-7 h-7 text-accent-400" />
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { time: '10:00 — 12:00', status: 'Занят', disabled: true },
                    { time: '12:30 — 14:30', status: 'Свободен', disabled: false },
                    { time: '15:00 — 17:00', status: 'Свободен', disabled: false },
                    { time: '17:30 — 19:30', status: 'Свободен', disabled: false },
                  ].map((slot) => (
                    <div
                      key={slot.time}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${
                        slot.disabled
                          ? 'border-white/5 bg-white/[0.02] opacity-50'
                          : 'border-white/10 bg-white/[0.04] hover:border-accent-400/30 hover:bg-accent-500/5 cursor-pointer'
                      }`}
                    >
                      <span className="text-sm font-500 text-ink-200">{slot.time}</span>
                      <span
                        className={`text-xs font-600 px-2.5 py-1 rounded-full ${
                          slot.disabled
                            ? 'bg-red-500/10 text-red-400'
                            : 'bg-green-500/10 text-green-400'
                        }`}
                      >
                        {slot.status}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href="#contact-form"
                  className="block w-full py-3.5 rounded-xl bg-accent-500 hover:bg-accent-400 text-white text-center font-600 transition-all shadow-lg shadow-accent-500/20"
                >
                  Забронировать время
                </a>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-3 flex items-center gap-2.5 animate-float">
                <ShieldCheck className="w-5 h-5 text-green-400" />
                <div className="leading-none">
                  <p className="text-xs text-ink-400">Гарантия</p>
                  <p className="text-sm font-600 text-white">2 года</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#trust"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-400 hover:text-accent-400 transition-colors animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  );
}
