const values = [
  {
    title: "Аутсорсинг",
    desc: "Это передача определенных бизнес-процессов, в данном случае — управления персоналом, внешней компании-эксперту",
  },
  {
    title: "Скорость без потери качества",
    desc: "Первые кандидаты — в течение 5 рабочих дней.",
  },
  {
    title: "Долгосрочная гарантия",
    desc: "Бесплатная замена, если кандидат не прошёл испытательный срок.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-10 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <p className="text-sm font-semibold tracking-[0.12em] text-blue-500 uppercase mb-4">
              О компании
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight">
              Что такое аутсорсинг и зачем он нужен ?
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Мы не просто ищем кандидатов — мы погружаемся в контекст вашей
              компании, культуру и задачи. Каждый подбор строится на глубоком
              анализе, а не шаблонных объявлениях.
            </p>
            <p className="text-gray-500 leading-relaxed">
              За 7 лет работы Demey закрыл более 800 позиций от линейного
              персонала до C-level руководителей в компаниях из разных отраслей.
            </p>
          </div>

          {/* Right: values */}
          <div className="space-y-6">
            {values.map((v, i) => (
              <div
                key={i}
                className="flex gap-5 p-2 md:p-6 border border-gray-100 rounded-xl  hover:-translate-y-2 hover:shadow-lg hover:border-blue-100 hover:bg-blue-50 transition-all duration-200"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center font-bold text-lg">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-1">
                    {v.title}
                  </h3>
                  <p className="text-base text-gray-500 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
