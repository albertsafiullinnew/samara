import { Check, Star, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Диагностика',
    price: '0 ₽',
    period: 'бесплатно',
    description: 'Выезд и диагностика — бесплатно. Платите только за результат.',
    features: [
      'Выезд мастера по Самаре',
      'Полная диагностика устройства',
      'Согласование цены до работ',
      'Консультация по апгрейду',
      'Не починим — платить не нужно',
    ],
    cta: 'Вызвать на диагностику',
    highlight: false,
  },
  {
    name: 'Стандарт',
    price: 'от 990 ₽',
    period: 'за услугу',
    description: 'Самые частые услуги для дома и офиса. Честная цена без накруток.',
    features: [
      'Установка Windows / Linux / macOS',
      'Удаление вирусов и реклама ПО',
      'Настройка интернета и Wi-Fi',
      'Установка драйверов и программ',
      'Замена термопасты и чистка',
      'Подключение принтеров и периферии',
      'Гарантия на работы — 6 месяцев',
    ],
    cta: 'Выбрать услугу',
    highlight: true,
    badge: 'Хит — 68% обращений',
  },
  {
    name: 'Апгрейд и ремонт',
    price: 'от 1 500 ₽',
    period: 'за услугу',
    description: 'Сложный ремонт, замена комплектующих и модернизация.',
    features: [
      'Замена матрицы ноутбука',
      'Ремонт после залития',
      'Замена SSD / HDD + перенос данных',
      'Апгрейд RAM и видеокарты',
      'Восстановление данных',
      'Монтаж локальной сети',
      'Гарантия на работы — до 2 лет',
    ],
    cta: 'Обсудить ремонт',
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24">
      <div className="absolute inset-0 bg-radial-glow opacity-50" />
      <div className="relative max-w-7xl mx-auto section-padding">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-accent-300 font-500">
            Прозрачные цены
          </span>
          <h2 className="font-display font-700 text-3xl sm:text-4xl lg:text-5xl text-white text-balance">
            Честная стоимость — <span className="gradient-text">без скрытых платежей</span>
          </h2>
          <p className="text-ink-300 max-w-2xl mx-auto text-lg">
            Цена согласовывается до начала работ. Выезд и диагностика бесплатно
            при заказе ремонта.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative glass-card p-8 flex flex-col transition-all duration-300 ${
                plan.highlight
                  ? 'border-accent-400/40 bg-accent-500/[0.04] lg:scale-105 hover:-translate-y-1'
                  : 'hover:border-white/20 hover:-translate-y-1'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-accent-500 text-white text-xs font-600 flex items-center gap-1.5 shadow-lg shadow-accent-500/30">
                  <Star className="w-3.5 h-3.5 fill-white" />
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display font-600 text-xl text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-700 text-4xl text-white">{plan.price}</span>
                  <span className="text-sm text-ink-400">{plan.period}</span>
                </div>
                <p className="text-sm text-ink-300 mt-3">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-ink-200">
                    <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      plan.highlight ? 'bg-accent-500/20' : 'bg-white/5'
                    }`}>
                      <Check className={`w-3.5 h-3.5 ${plan.highlight ? 'text-accent-400' : 'text-ink-300'}`} />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact-form"
                className={`block w-full py-3.5 rounded-xl text-center font-600 transition-all ${
                  plan.highlight
                    ? 'bg-accent-500 hover:bg-accent-400 text-white shadow-lg shadow-accent-500/30'
                    : 'glass hover:bg-white/10 text-white'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-ink-400 text-sm mt-8">
          Точную цену мастер назовёт после бесплатной диагностики. Оплата наличными или переводом.
        </p>
      </div>
    </section>
  );
}
