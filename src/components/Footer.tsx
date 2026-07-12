import { Cpu, Phone, MapPin, Clock, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contacts" className="relative border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="grid lg:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-700 text-lg text-white">нео</span>
                <span className="text-[10px] text-ink-400 tracking-widest uppercase">Самара</span>
              </div>
            </div>
            <p className="text-ink-300 max-w-md leading-relaxed">
              Компьютерный мастер с выездом на дом в Самаре. Ремонт, настройка
              и обслуживание ПК, ноутбуков и сетей. Честные цены, гарантия до 2 лет.
            </p>
            <div className="glass-card p-5">
              <p className="text-xs text-ink-400 uppercase tracking-wider mb-2">Реквизиты</p>
              <p className="text-sm text-ink-200 font-500">ИП Сафиуллин Альберт Камильевич</p>
              <p className="text-sm text-ink-400">ИНН 645399894211</p>
            </div>
          </div>

          {/* Contacts */}
          <div className="space-y-4">
            <p className="text-sm font-600 text-white uppercase tracking-wider mb-4">Контакты</p>
            <a href="tel:+79270561495" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5 text-accent-400" />
              </div>
              <span className="text-ink-200 group-hover:text-white transition-colors">
                +7 927 056-14-95
              </span>
            </a>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-accent-400" />
              </div>
              <span className="text-ink-200">г. Самара, выезд по городу</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-accent-400" />
              </div>
              <span className="text-ink-200">Ежедневно, 8:00 — 22:00</span>
            </div>
          </div>

          {/* Nav */}
          <div className="space-y-4">
            <p className="text-sm font-600 text-white uppercase tracking-wider mb-4">Навигация</p>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Услуги', href: '#services' },
                { label: 'Цены', href: '#pricing' },
                { label: 'Как работаем', href: '#process' },
                { label: 'Отзывы', href: '#reviews' },
                { label: 'Вопросы', href: '#faq' },
                { label: 'Заявка', href: '#contact-form' },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-ink-300 hover:text-accent-300 transition-colors text-sm"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-400">
            © {new Date().getFullYear()} нео Самара — ИП Сафиуллин А. К. Все права защищены.
          </p>
          <p className="text-xs text-ink-400">
            ИНН 645399894211 · ОГРНИП 311645208400020
          </p>
        </div>
      </div>
    </footer>
  );
}
