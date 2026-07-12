import { useEffect, useState } from 'react';
import { Phone, Menu, X, Cpu } from 'lucide-react';

const links = [
  { label: 'Услуги', href: '#services' },
  { label: 'Цены', href: '#pricing' },
  { label: 'Как работаем', href: '#process' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Контакты', href: '#contacts' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink-950/80 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto section-padding flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center shadow-lg shadow-accent-500/20 group-hover:scale-105 transition-transform">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-700 text-lg text-white tracking-tight">нео</span>
            <span className="text-[10px] text-ink-400 tracking-widest uppercase">Самара</span>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-ink-300 hover:text-white transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+79270561495"
            className="flex items-center gap-2 text-sm font-500 text-white hover:text-accent-300 transition-colors"
          >
            <Phone className="w-4 h-4" />
            +7 927 056-14-95
          </a>
          <a
            href="#contact-form"
            className="px-5 py-2.5 rounded-xl bg-accent-500 hover:bg-accent-400 text-white text-sm font-600 transition-all shadow-lg shadow-accent-500/30 hover:shadow-accent-400/40 hover:-translate-y-0.5"
          >
            Вызвать мастера
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden w-10 h-10 rounded-xl glass flex items-center justify-center text-white"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden mt-3 mx-4 glass rounded-2xl p-6 animate-fade-in-up">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-ink-200 hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+79270561495"
              className="flex items-center gap-2 text-white font-500 pt-2 border-t border-white/10"
            >
              <Phone className="w-4 h-4 text-accent-400" />
              +7 927 056-14-95
            </a>
            <a
              href="#contact-form"
              onClick={() => setOpen(false)}
              className="px-5 py-3 rounded-xl bg-accent-500 text-white text-center font-600"
            >
              Вызвать мастера
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
