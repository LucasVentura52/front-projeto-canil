"use client";

import { useState, useEffect } from "react";
import { useCountUp } from "@/hooks/useScrollAnimation";

interface StatItem {
  number: number;
  suffix: string;
  label: string;
  icon: string;
}

const stats: StatItem[] = [
  { number: 500, suffix: "+", label: "Cães Adotados", icon: "🐕" },
  { number: 10, suffix: "+", label: "Anos de Atuação", icon: "📅" },
  { number: 50, suffix: "+", label: "Cães Disponíveis", icon: "🏠" },
  { number: 100, suffix: "%", label: "Dedicação", icon: "❤️" },
];

export default function StatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useState<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );

    const el = document.querySelector("[data-stats]");
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 bg-cream border-y border-warm-light/30" data-stats>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  stat,
  index,
  isVisible,
}: {
  stat: StatItem;
  index: number;
  isVisible: boolean;
}) {
  const count = useCountUp(stat.number, 2000, isVisible);

  return (
    <div
      className="text-center transition-all duration-500"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="text-3xl mb-2">{stat.icon}</div>
      <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
        {count}
        <span className="text-accent">{stat.suffix}</span>
      </div>
      <div className="text-sm text-foreground/60 font-medium">{stat.label}</div>
    </div>
  );
}
