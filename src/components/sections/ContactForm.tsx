"use client";

import { useState } from "react";

const directions = [
  "Executive Search",
  "IT-рекрутинг",
  "Массовый подбор",
  "Аутсорс HR",
  "Другое",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    direction: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: replace with your API endpoint / email service (e.g. Resend, Formspree)
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-10 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: info */}
          <div className="text-white">
            <p className="text-sm font-medium tracking-[0.12em] text-blue-400 uppercase mb-4">
              Контакты
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold leading-tight tracking-tight mb-6">
              Расскажите о вашей задаче
            </h2>
            <p className="text-white/50 leading-relaxed mb-10">
              Мы свяжемся с вами в течение одного рабочего часа и предложим
              оптимальное решение.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                    <path
                      d="M2 4a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V4z"
                      stroke="#5595F9"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M2 7l8 5 8-5"
                      stroke="#5595F9"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-white/40 mb-0.5">Email</p>
                  <p className="text-sm text-white">hello@demey.kz</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                    <path
                      d="M3 4a1 1 0 011-1h2.5a1 1 0 011 .75l.75 3a1 1 0 01-.29.95l-1.2 1.2a10 10 0 004.3 4.3l1.2-1.2a1 1 0 01.95-.29l3 .75a1 1 0 01.75 1v2.5a1 1 0 01-1 1C7.16 17 3 12.84 3 4z"
                      stroke="#5595F9"
                      strokeWidth="1.4"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-white/40 mb-0.5">Телефон</p>
                  <p className="text-sm text-white">+7 (727) 000-00-00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-white rounded-2xl p-8">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-4">
                  <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
                    <path
                      d="M5 13l4 4L19 7"
                      stroke="#1A6BF0"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Заявка отправлена
                </h3>
                <p className="text-gray-500 text-sm">
                  Мы свяжемся с вами в ближайшее время.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">
                      Ваше имя *
                    </label>
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Бекжан Муратжан"
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">
                      Компания *
                    </label>
                    <input
                      required
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="ТОО Мекеме"
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="bekzhan@company.kz"
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">
                    Телефон
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+7 (___) ___-__-__"
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">
                    Направление подбора
                  </label>
                  <select
                    name="direction"
                    value={form.direction}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all bg-white text-gray-700"
                  >
                    <option value="">Выберите направление</option>
                    {directions.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">
                    Сообщение
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Опишите задачу..."
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-black hover:bg-gray-900 disabled:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                >
                  {loading ? "Отправляем..." : "Отправить заявку"}
                </button>

                <p className="text-xs text-center text-gray-400">
                  Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
