"use client";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen bg-black flex items-center  pt-16"
      style={{
        backgroundImage: "url('/scott-blake-x-ghf9LjrVg-unsplash.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Decorative circles */}
      {/*       <div className="absolute right-[-60px] top-[80px] w-[500px] h-[500px] rounded-full border border-white/5 pointer-events-none" />
      <div className="absolute right-[60px] top-[160px] w-[300px] h-[300px] rounded-full border border-blue-500/20 pointer-events-none" />
      <div className="absolute right-[140px] top-[220px] w-[140px] h-[140px] rounded-full border border-blue-500/10 pointer-events-none" /> */}

      {/* Subtle grid */}
      {/*       <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      /> */}

      {/* Blue glow */}
      {/*       <div
        className="absolute right-[10%] top-[20%] w-[360px] h-[360px] rounded-full pointer-events-none opacity-20"
        style={{
          background: "radial-gradient(circle, #1A6BF0 0%, transparent 70%)",
        }}
      /> */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative max-w-6xl mx-auto px-6 py-24">
        <div className="max-w-2xl">
          <p className="inline-block text-xs font-semibold tracking-[0.15em] text-blue-400 uppercase mb-6 border border-blue-500/30 px-3 py-1.5 rounded-sm">
            Аутсорсинг персонала
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] tracking-tight mb-8">
            Находим людей,{" "}
            <span className="text-blue-500">которые двигают</span> бизнес вперёд
          </h1>

          <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-lg font-normal">
            экономим ваше время и деньги
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="px-7 py-3.5 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold rounded-lg transition-all duration-200"
            >
              Оставить заявку
            </a>
            <a
              href="#services"
              className="px-7 py-3.5 border border-white/20 hover:border-white/50 text-white/70 hover:text-white text-sm font-medium rounded-lg transition-all duration-200"
            >
              Наши услуги →
            </a>
          </div>
        </div>
      </div>

      {/* <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" /> */}
    </section>
  );
}
