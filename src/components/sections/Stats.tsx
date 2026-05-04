"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 600, suffix: "+", label: "Специалистов" },
  { value: 2018, suffix: " года", label: "На рынке" },
  { value: 94, suffix: "%", label: "Удержание кандидатов" },
  { value: 120, suffix: "+", label: "Клиентов-компаний" },
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [current, setCurrent] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 1800;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // easeOutExpo — резкий старт, плавное торможение
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      setCurrent(Math.round(eased * value));

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [started, value]);

  return (
    <p ref={ref} className="font-bold text-4xl text-gray-900 mb-2">
      {current}
      {suffix}
    </p>
  );
}

export default function Stats() {
  return (
    <section className="border-y border-gray-100 py-5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-gray-200">
          {stats.map((s) => (
            <div key={s.label} className="px-8 py-10 text-center">
              <AnimatedNumber value={s.value} suffix={s.suffix} />
              <p className="text-sm text-gray-400">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
