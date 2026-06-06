import { useEffect, useState } from "react";

type ThemeMode = "night" | "dusk" | "dawn";

interface ThemeCardProps {
  title: string;
  mode: ThemeMode;
  active?: boolean;
}

export function ThemeCard({ title, mode, active = false }: ThemeCardProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => setCount((n) => n + 1), 1000);
    return () => clearInterval(timer);
  }, [active]);

  return (
    <section className="theme-card" data-mode={mode}>
      <h2>{title}</h2>
      <button onClick={() => setCount((n) => n + 1)}>Count: {count}</button>
      <a href="https://example.com/docs">Docs</a>
    </section>
  );
}
