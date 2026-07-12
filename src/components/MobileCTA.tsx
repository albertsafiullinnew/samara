import { useEffect, useState } from 'react';
import { Phone, Zap } from 'lucide-react';

export default function MobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-3 bg-ink-950/90 backdrop-blur-xl border-t border-white/10 animate-fade-in-up">
      <div className="flex gap-3">
        <a
          href="tel:+79270561495"
          className="flex-1 py-3.5 rounded-xl glass text-white font-600 flex items-center justify-center gap-2"
        >
          <Phone className="w-5 h-5 text-accent-400" />
          Позвонить
        </a>
        <a
          href="#contact-form"
          className="flex-1 py-3.5 rounded-xl bg-accent-500 hover:bg-accent-400 text-white font-600 flex items-center justify-center gap-2 shadow-lg shadow-accent-500/30"
        >
          <Zap className="w-5 h-5" />
          Заявка
        </a>
      </div>
    </div>
  );
}
