import { Monitor, Laptop, Wifi, HardDrive, Shield, Printer, Network, Settings, Cloud, Cpu } from 'lucide-react';

const categories = [
  {
    icon: Monitor,
    title: 'Ремонт ПК',
    color: 'from-blue-500/20 to-blue-600/5',
    services: [
      'Диагностика и чистка от пыли',
      'Замена термопасты, кулеров',
      'Замена БП, материнской платы',
      'Апгрейд: RAM, SSD, видеокарта',
    ],
  },
  {
    icon: Laptop,
    title: 'Ремонт ноутбуков',
    color: 'from-accent-500/20 to-accent-600/5',
    services: [
      'Замена матрицы и клавиатуры',
      'Ремонт после залития жидкостью',
      'Замена разъёмов питания',
      'Чистка системы охлаждения',
    ],
  },
  {
    icon: Wifi,
    title: 'Настройка интернета',
    color: 'from-green-500/20 to-green-600/5',
    services: [
      'Настройка роутеров Wi-Fi',
      'Прошивка и замена роутеров',
      'Усиление сигнала, репитеры',
      'Подключение провайдеров',
    ],
  },
  {
    icon: HardDrive,
    title: 'Восстановление данных',
    color: 'from-amber-500/20 to-amber-600/5',
    services: [
      'Восстановление после удаления',
      'Восстановление с битых дисков',
      'Перенос данных на новый накопитель',
      'Диагностика SMART',
    ],
  },
  {
    icon: Shield,
    title: 'Удаление вирусов',
    color: 'from-red-500/20 to-red-600/5',
    services: [
      'Удаление вирусов и рекламного ПО',
      'Настройка антивируса',
      'Защита от шифровальщиков',
      'Удалённая помощь',
    ],
  },
  {
    icon: Printer,
    title: 'Оргтехника и периферия',
    color: 'from-purple-500/20 to-purple-600/5',
    services: [
      'Подключение принтеров и МФУ',
      'Заправка и ремонт принтеров',
      'Настройка сканеров',
      'Подключение мониторов и ТВ',
    ],
  },
  {
    icon: Network,
    title: 'Сети и серверы',
    color: 'from-cyan-500/20 to-cyan-600/5',
    services: [
      'Монтаж локальных сетей',
      'Настройка серверов Windows / Linux',
      'Видеонаблюдение и IP-камеры',
      'IT-аутсорсинг для бизнеса',
    ],
  },
  {
    icon: Settings,
    title: 'Установка и настройка ПО',
    color: 'from-indigo-500/20 to-indigo-600/5',
    services: [
      'Установка Windows 10/11, Linux, macOS',
      'Настройка драйверов и программ',
      'Перенос системы на SSD',
      'Оптимизация и ускорение работы',
    ],
  },
  {
    icon: Cloud,
    title: 'Облако и синхронизация',
    color: 'from-teal-500/20 to-teal-600/5',
    services: [
      'Настройка облачных хранилищ',
      'Резервное копирование',
      'Синхронизация между устройствами',
      'Удалённый доступ к ПК',
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-accent-300 font-500">
            Продуктовая матрица
          </span>
          <h2 className="font-display font-700 text-3xl sm:text-4xl lg:text-5xl text-white text-balance">
            Полный спектр услуг — <span className="gradient-text">от диагностики до сервера</span>
          </h2>
          <p className="text-ink-300 max-w-2xl mx-auto text-lg">
            9 направлений, 40+ услуг. Если вашей проблемы нет в списке — позвоните,
            решим 95% задач на месте.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="group glass-card p-6 hover:border-accent-400/30 transition-all hover:-translate-y-1 duration-300"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <cat.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-600 text-xl text-white mb-4">{cat.title}</h3>
              <ul className="space-y-2.5">
                {cat.services.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-sm text-ink-300">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-400 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 glass-card p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-accent-500/15 flex items-center justify-center flex-shrink-0">
              <Cpu className="w-7 h-7 text-accent-400" />
            </div>
            <div>
              <p className="font-600 text-white text-lg">Не нашли нужную услугу?</p>
              <p className="text-ink-300 text-sm">Позвоните — расскажем стоимость за 2 минуты</p>
            </div>
          </div>
          <a
            href="tel:+79270561495"
            className="px-6 py-3.5 rounded-xl bg-accent-500 hover:bg-accent-400 text-white font-600 transition-all shadow-lg shadow-accent-500/20 whitespace-nowrap"
          >
            +7 927 056-14-95
          </a>
        </div>
      </div>
    </section>
  );
}
