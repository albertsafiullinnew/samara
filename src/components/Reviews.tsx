import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Алексей М.',
    area: 'Кировский район',
    rating: 5,
    text: 'Ноутбук перестал включаться после падения. Мастер приехал через 40 минут, заменил матрицу и жёсткий диск за час. Цена как и обещал — без сюрпризов. Рекомендую!',
    service: 'Ремонт ноутбука',
  },
  {
    name: 'Елена С.',
    area: 'Центральный район',
    rating: 5,
    text: 'Компьютер жутко тормозил, дети не могли учиться. Мастер почистил от вирусов, установил SSD и перенёс систему. Как новый! Спасибо за честность.',
    service: 'Апгрейд ПК',
  },
  {
    name: 'Дмитрий К.',
    area: 'Промышленный район',
    rating: 5,
    text: 'Нужна была настройка сети в офисе на 8 компьютеров. Сделали быстро, всё работает без сбоев. Договор на обслуживание — выгодно для малого бизнеса.',
    service: 'Сети и серверы',
  },
  {
    name: 'Ольга В.',
    area: 'Ленинский район',
    rating: 5,
    text: 'Принтер не печатал, три сервиса отказали. Мастер нео Самара разобрался за 20 минут — проблема была в драйверах. Заплатила копейки. Профессионал!',
    service: 'Оргтехника',
  },
  {
    name: 'Сергей П.',
    area: 'Октябрьский район',
    rating: 5,
    text: 'Восстановили все фото с битого жёсткого диска. Думал, всё потеряно. Мастер сделал за полтора часа. Цена честная. Семейные архивы спасены!',
    service: 'Восстановление данных',
  },
  {
    name: 'Марина Л.',
    area: 'Самарский район',
    rating: 5,
    text: 'Настроили Wi-Fi по всей квартире — роутер был в дальней комнате, сигнал не доходил. Поставили репитер, всё летает. Приятно, что не навязывали лишнее.',
    service: 'Настройка интернета',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-24">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-accent-300 font-500">
            Отзывы клиентов
          </span>
          <h2 className="font-display font-700 text-3xl sm:text-4xl lg:text-5xl text-white text-balance">
            847 отзывов — <span className="gradient-text">средняя оценка 4.9</span>
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <span className="text-ink-300 ml-2">на Яндекс, Авито, Профи.ру</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="glass-card p-6 hover:border-accent-400/20 transition-all group flex flex-col"
            >
              <Quote className="w-8 h-8 text-accent-400/30 mb-3" />
              <p className="text-ink-200 text-sm leading-relaxed flex-1 mb-5">{r.text}</p>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white font-600 text-sm">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-600 text-white">{r.name}</p>
                    <p className="text-xs text-ink-400">{r.area}</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
              </div>
              <span className="mt-3 inline-block text-xs text-accent-300/80 font-500">
                {r.service}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
