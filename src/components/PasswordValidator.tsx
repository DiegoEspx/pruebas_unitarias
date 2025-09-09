import { useMemo, useState } from "react";

export default function PasswordValidator() {
  const [pwd, setPwd] = useState("");

  const rules = useMemo(() => {
    const minLen = pwd.length >= 8;
    const hasNumber = /\d/.test(pwd);
    const hasUpper = /[A-Z]/.test(pwd);

    return {
      minLen,
      hasNumber,
      hasUpper,
      allOk: minLen && hasNumber && hasUpper,
    };
  }, [pwd]);

  return (
    <div>
      <h1 className="text-white">Validador de Contraseñas</h1>

      <label className="text-white" htmlFor="password">Contraseña: </label>
      <input
        id="password"
        type="password"
        className="text-white border-2 border-red-700"
        aria-label="Contraseña"
        value={pwd}
        onChange={(e) => setPwd(e.target.value)}
      />

      <ul className="text-white">
        <li aria-label="Al menos 8 caracteres">
          {rules.minLen ? "✅" : "⬜"} Al menos 8 caracteres
        </li>
        <li aria-label="Contiene un número">
          {rules.hasNumber ? "✅" : "⬜"} Contiene un número
        </li>
        <li aria-label="Contiene una letra mayúscula">
          {rules.hasUpper ? "✅" : "⬜"} Contiene una letra mayúscula
        </li>
      </ul>

      {rules.allOk && <p role="status">Contraseña válida</p>}
    </div>
  );
}
