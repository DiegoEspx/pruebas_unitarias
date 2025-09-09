import { useState } from "react";

export default function MultiplicationTable() {
  const [valor, setValor] = useState<string>("");
  const [tabla, setTabla] = useState<number[]>([]);

  const generarTabla = () => {
    const n = parseInt(valor, 10);
    if (!isNaN(n)) {
      const resultados = Array.from({ length: 10 }, (_, i) => (i + 1) * n);
      setTabla(resultados);
    } else {
      setTabla([]);
    }
  };

  return (
    <div>
      <h1 className="text-white">Tablas de Multiplicar</h1>

      <label htmlFor="numero" className="text-white">Número: </label>
      <input
        id="numero"
        type="number"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
        className="text-white border-2 border-red-700"
        aria-label="Número"
      />

      <button className="text-white bg-red-700 rounded-full m-2 px-2 py-1" onClick={generarTabla}>Generar Tabla</button>

      <ul >
        {tabla.map((res, idx) => (
          <li key={idx} className="text-white">
            {parseInt(valor || "0", 10)} x {idx + 1} = {res}
          </li>
        ))}
      </ul>
    </div>
  );
}
