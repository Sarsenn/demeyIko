const reviews = [
  {
    text: "Закрыли позицию CTO за 3 недели. Качество кандидатов — на голову выше других агентств, с которыми мы работали.",
    name: "Алексей Мусин",
    role: "CEO, TechVenture",
    initials: "АМ",
    industry: "IT",
  },
  {
    text: "Demey понял специфику нашей отрасли с первого разговора. Теперь работаем только с ними — уже третий год подряд.",
    name: "Зарина Нурова",
    role: "HR Director, КМГ",
    initials: "ЗН",
    industry: "Нефть и газ",
  },
  {
    text: "Закрыли 45 вакансий за два месяца для нового завода. Команда Demey работает как часы — без лишних слов и задержек.",
    name: "Денис Поляков",
    role: "COO, ProduceLab",
    initials: "ДП",
    industry: "Производство",
  },
  {
    text: "Искали финансового директора полгода сами — безрезультатно. Demey закрыл задачу за 18 дней. Впечатлены.",
    name: "Мария Сейткали",
    role: "Founder, Finhub",
    initials: "МС",
    industry: "Финтех",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <p className="text-sm font-semibold tracking-[0.12em] text-blue-500 uppercase mb-4">
            Отзывы
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            Что говорят клиенты
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="p-2  md:p-8 border border-gray-100 rounded-2xl  hover:-translate-y-2 hover:border-blue-100 hover:bg-blue-50/50 transition-all duration-200"
            >
              <div className="font-extrabold text-5xl text-blue-300 leading-none mb-4 select-none">
                "
              </div>
              <p className="text-gray-600 leading-relaxed mb-8 text-[15px]">
                {r.text}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-xs font-semibold tracking-wide">
                    {r.initials}
                  </div>
                  <div>
                    <p className="text-[14px] md:text-base  font-semibold text-gray-900">
                      {r.name}
                    </p>
                    <p className="text-[13px] md:text-sm  text-gray-400">
                      {r.role}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] md:text-sm font-semibold text-blue-500 bg-blue-50 px-3 py-1 rounded-full">
                  {r.industry}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
