import { useState } from "react";

export default function UnitConverter() {
  const [celsius, setCelsius] = useState<string>("");
  const [fahrenheit, setFahrenheit] = useState<string>("");

  const convertir = () => {
    const c = parseFloat(celsius);
    if (!isNaN(c)) {
      const f = c * 1.8 + 32;
      setFahrenheit(f.toFixed(2));
    } else {
      setFahrenheit("");
    }
  };

  return (
    <div className="text-white">
      <h1>Conversor de Unidades</h1>

      <label htmlFor="celsius">Celsius: </label>
      <input
        id="celsius"
        type="number"
        aria-label="Celsius"
        className="border-2 border-red-700 m-3"
        value={celsius}
        onChange={(e) => setCelsius(e.target.value)}
      />

      <button className="bg-red-600 rounded-full px-2 py-1" onClick={convertir}>
        Convertir
      </button>

      <label htmlFor="fahrenheit" className="ml-3">
        Fahrenheit:{" "}
      </label>
      <input
        id="fahrenheit"
        type="text"
        aria-label="Fahrenheit"
        className="border-2 border-red-700 m-3"
        value={fahrenheit}
        readOnly
      />
    </div>
  );
}
