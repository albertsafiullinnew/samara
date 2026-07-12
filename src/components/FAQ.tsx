import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Сколько стоит выезд мастера?',
    a: 'Выезд мастера по Самаре — бесплатно. Диагностика тоже бесплатна. Вы платите только за ремонт, и только если проблема решена. Точную цену мастер называет после диагностики, до начала работ.',
  },
  {
    q: 'Как быстро приедет мастер?',
    a: 'Среднее время выезда по Самаре — 45 минут. В районах дальше от центра — до 1,5 часов. Точное время согласуем при заявке. Работаем ежедневно с 8:00 до 22:00.',
  },
  {
    q: 'Даёте ли вы гарантию?',
    a: 'Да. Гарантия на работы — от 6 месяцев до 2 лет, в зависимости от типа ремонта. На заменённые комплектующие — гарантия от производителя. Если проблема повторится в гарантийный срок — исправим бесплатно.',
  },
  {
    q: 'Можно ли решить проблему удалённо?',
    a: 'Да, многие задачи решаются удалённо: удаление вирусов, настройка программ, установка драйверов, оптимизация работы. Удалённая помощь стоит дешевле — от 500 рублей. Если удалённо решить нельзя, мастер приедет на дом.',
  },
  {
    q: 'Какие районы Самары обслуживаете?',
    a: 'Обслуживаем все районы Самары: Кировский, Промышленный, Ленинский, Октябрьский, Самарский, Советский. Также выезжаем в пригород: Новокуйбышевск, Чапаевск, Красный Яр, Управленческий.',
  },
  {
    q: 'Как оплатить услугу?',
    a: 'Принимаем наличные, перевод на карту, СБП, безнал для юридических лиц. Оплата только после выполнения работ и проверки результата. Для постоянных клиентов и бизнеса — договор на абонентское обслуживание.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24">
      <div className="max-w-4xl mx-auto section-padding">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-accent-300 font-500">
            Частые вопросы
          </span>
          <h2 className="font-display font-700 text-3xl sm:text-4xl lg:text-5xl text-white text-balance">
            Отвечаем на <span className="gradient-text">частые вопросы</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`glass-card overflow-hidden transition-all ${
                open === i ? 'border-accent-400/20' : ''
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-6 text-left"
              >
                <span className="font-600 text-white text-lg">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-accent-400 flex-shrink-0 transition-transform duration-300 ${
                    open === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  open === i ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <p className="px-6 pb-6 text-ink-300 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
