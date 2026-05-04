const nav = [
  { label: "О нас", href: "#about" },
  { label: "Услуги", href: "#services" },
  { label: "Отзывы", href: "#reviews" },
  { label: "Контакты", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 text-white">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-2xl font-bold text-white mb-2">DemeyIko</p>
            <p className="text-sm text-white/40">
              Рекрутинговое агентство. Казахстан.
            </p>
          </div>

          <nav className="flex flex-wrap gap-6">
            {nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-white/50 hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="text-right">
            <p className="text-sm text-white">salem@demeyIko.kz</p>
            <p className="text-sm text-white/40">+7 (727) 000-00-00</p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/25">
          <p>© {new Date().getFullYear()} DemeyIko. Все права защищены.</p>
          <p>Политика конфиденциальности</p>
        </div>
      </div>
    </footer>
  );
}
