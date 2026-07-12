import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Phone, MapPin, Clock, User, Wrench } from 'lucide-react';
import { supabase } from '../lib/supabase';

const services = [
  'Ремонт ПК',
  'Ремонт ноутбука',
  'Настройка интернета',
  'Удаление вирусов',
  'Восстановление данных',
  'Установка ПО',
  'Апгрейд / замена деталей',
  'Оргтехника / принтеры',
  'Сети и серверы',
  'Другое',
];

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(services[0]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setStatus('error');
      setError('Заполните имя и телефон');
      return;
    }

    setStatus('loading');
    setError('');

    try {
      const { error: dbError } = await supabase.from('leads').insert({
        name: name.trim(),
        phone: phone.trim(),
        service,
        message: message.trim() || null,
      });

      if (dbError) throw dbError;

      setStatus('success');
      setName('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Не удалось отправить заявку. Позвоните нам.');
    }
  };

  return (
    <section id="contact-form" className="relative py-24">
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="absolute top-1/2 -left-32 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto section-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: info */}
          <div className="space-y-8">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-accent-300 font-500 mb-4">
                Заявка на выезд
              </span>
              <h2 className="font-display font-700 text-3xl sm:text-4xl lg:text-5xl text-white text-balance leading-tight">
                Оставьте заявку — <span className="gradient-text">перезвоним за 5 минут</span>
              </h2>
              <p className="text-ink-300 text-lg mt-4 max-w-md">
                Заполните форму или позвоните. Мастер приедет в удобное время,
                диагностика бесплатно.
              </p>
            </div>

            <div className="space-y-4">
              <a href="tel:+79270561495" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-accent-400" />
                </div>
                <div>
                  <p className="text-xs text-ink-400 uppercase tracking-wider">Телефон</p>
                  <p className="text-lg font-600 text-white group-hover:text-accent-300 transition-colors">
                    +7 927 056-14-95
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-accent-400" />
                </div>
                <div>
                  <p className="text-xs text-ink-400 uppercase tracking-wider">Зона выезда</p>
                  <p className="text-lg font-600 text-white">Самара и пригород</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-accent-400" />
                </div>
                <div>
                  <p className="text-xs text-ink-400 uppercase tracking-wider">Режим работы</p>
                  <p className="text-lg font-600 text-white">Ежедневно, 8:00 — 22:00</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/15 flex items-center justify-center flex-shrink-0">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400" />
                </span>
              </div>
              <p className="text-sm text-ink-200">
                <span className="font-600 text-white">3 свободных слота</span> на сегодня. Успейте забронировать!
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="glass-card p-8">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-20 h-20 rounded-full bg-green-500/15 flex items-center justify-center mb-6 animate-fade-in-up">
                  <CheckCircle2 className="w-10 h-10 text-green-400" />
                </div>
                <h3 className="font-display font-700 text-2xl text-white mb-3">Заявка принята!</h3>
                <p className="text-ink-300 max-w-sm">
                  Мастер перезвонит вам в течение 5 минут. Если срочно — звоните:
                </p>
                <a
                  href="tel:+79270561495"
                  className="mt-6 px-6 py-3 rounded-xl bg-accent-500 hover:bg-accent-400 text-white font-600 transition-all"
                >
                  +7 927 056-14-95
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="flex items-center gap-2 text-sm font-500 text-ink-200 mb-2">
                    <User className="w-4 h-4 text-accent-400" />
                    Ваше имя
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Как к вам обращаться"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-ink-500 focus:outline-none focus:border-accent-400/50 focus:bg-white/[0.07] transition-all"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-500 text-ink-200 mb-2">
                    <Phone className="w-4 h-4 text-accent-400" />
                    Телефон
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+7 ___ ___-__-__"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-ink-500 focus:outline-none focus:border-accent-400/50 focus:bg-white/[0.07] transition-all"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-500 text-ink-200 mb-2">
                    <Wrench className="w-4 h-4 text-accent-400" />
                    Услуга
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-accent-400/50 focus:bg-white/[0.07] transition-all appearance-none cursor-pointer"
                  >
                    {services.map((s) => (
                      <option key={s} value={s} className="bg-ink-900 text-white">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-500 text-ink-200 mb-2 block">
                    Опишите проблему (необязательно)
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    placeholder="Что случилось с компьютером?"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-ink-500 focus:outline-none focus:border-accent-400/50 focus:bg-white/[0.07] transition-all resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-4 rounded-xl bg-accent-500 hover:bg-accent-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-600 transition-all shadow-lg shadow-accent-500/30 flex items-center justify-center gap-2.5"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Отправляем...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Вызвать мастера
                    </>
                  )}
                </button>

                <p className="text-xs text-ink-400 text-center">
                  Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
                  Спам не рассылаем.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
