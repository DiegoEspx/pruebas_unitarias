// src/components/ClickCounter.tsx
import { useEffect, useState } from "react";

export default function ClickCounter() {
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem("clickCount");
    return saved ? parseInt(saved, 10) : 0;
  });

  useEffect(() => {
    localStorage.setItem("clickCount", count.toString());
  }, [count]);

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-4">Contador de Clics</h1>
      <p>Has hecho clic {count} veces</p>
      <button
        onClick={() => setCount((prev) => prev + 1)}
        className="bg-red-700 text-white px-4 py-2 rounded-full"
      >
        Incrementar
      </button>
    </div>
  );
}