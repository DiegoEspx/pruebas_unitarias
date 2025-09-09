import { useState } from "react";

export default function MultiplicationTable() {
  const [numero, setNumero] = useState<number>(0);
  const [tabla, setTabla] = useState<string[]>([]);

  const generarTabla = () => {
    const resultados: string[] = [];
    for (let i = 1; i <= 10; i++) {
      resultados.push(`${numero} x ${i} = ${numero * i}`);
    }
    setTabla(resultados);
  };

  return (
    <div>
      <h1>Tablas de Multiplicar</h1>

      <label htmlFor="num">Número</label>
      <input
        id="num"
        type="number"
        aria-label="Número"
        value={numero}
        onChange={(e) => setNumero(parseInt(e.target.value))}
      />
      <button onClick={generarTabla}>Generar Tabla</button>

      <ul>
        {tabla.map((linea, idx) => (
          <li key={idx}>{linea}</li>
        ))}
      </ul>
    </div>
  );
}
