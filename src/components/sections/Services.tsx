const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path
          d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Executive Search",
    desc: "Поиск топ-менеджеров, директоров и редких специалистов методом прямого поиска. Работаем с закрытыми кандидатами, которые не ищут работу активно.",
    tag: "Топ-позиции",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path
          d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    title: "Массовый подбор",
    desc: "Быстрое и качественное закрытие больших потоков вакансий. Выстраиваем воронку подбора и обеспечиваем стабильный поток кандидатов.",
    tag: "Скорость",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <polyline
          points="16 18 22 12 16 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="8 6 2 12 8 18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "IT-рекрутинг",
    desc: "Подбор разработчиков, тимлидов, DevOps, аналитиков. Наши рекрутеры разбираются в технологиях и умеют оценивать hard skills.",
    tag: "Технологии",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <rect
          x="2"
          y="3"
          width="20"
          height="14"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M8 21h8M12 17v4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    title: "Аутсорс HR",
    desc: "Полное HR-сопровождение под ключ: от написания вакансий до онбординга. Идеально для компаний без собственного HR-отдела.",
    tag: "Под ключ",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-10 bg-gray-50/60">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <p className="text-sm font-semibold tracking-[0.12em] text-blue-500 uppercase mb-4">
            Услуги
          </p>
          <div className="flex flex-col md:flex-row   md:items-start justify-between gap-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Направления работы
            </h2>
            <p className="text-gray-500 text-lg max-w-sm">
              Закрываем любые позиции — от линейного персонала до руководителей
              высшего звена.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="group bg-white p-2 md:p-8 rounded-2xl border  hover:-translate-y-2 border-gray-100 hover:border-blue-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-black text-white flex items-center justify-center group-hover:bg-blue-500 transition-colors duration-200">
                  {s.icon}
                </div>
                <span className="text-xs  font-semibold text-blue-500 bg-blue-50 px-3 py-1 rounded-full">
                  {s.tag}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {s.title}
              </h3>
              <p className="text-lg text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
