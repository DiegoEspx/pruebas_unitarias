import { render, screen, fireEvent } from "@testing-library/react";
import PasswordValidator from "./PasswordValidator";

describe("PasswordValidator (básico)", () => {
  test("renderiza título, input y lista de requisitos", () => {
    render(<PasswordValidator />);

    expect(
      screen.getByRole("heading", { name: /validador de contraseñas/i })
    ).toBeInTheDocument();

    expect(screen.getByLabelText(/contraseña/i)).toBeInTheDocument();

    expect(screen.getByLabelText(/al menos 8 caracteres/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/contiene un número/i)).toBeInTheDocument();
    expect(
      screen.getByLabelText(/contiene una letra mayúscula/i)
    ).toBeInTheDocument();
  });

  test("solo cumple longitud cuando se escribe exactamente 8 letras (ej. 'holacasa')", () => {
    render(<PasswordValidator />);
    const input = screen.getByLabelText(/contraseña/i);

    fireEvent.change(input, { target: { value: "holacasa" } }); // 8 letras

    expect(screen.getByLabelText(/al menos 8 caracteres/i)).toHaveTextContent(
      /^✅/
    );
    expect(screen.getByLabelText(/contiene un número/i)).toHaveTextContent(
      /^⬜/
    );
    expect(
      screen.getByLabelText(/contiene una letra mayúscula/i)
    ).toHaveTextContent(/^⬜/);

    expect(
      screen.queryByRole("status", { name: /contraseña válida/i })
    ).not.toBeInTheDocument();
  });

  test("cumple longitud y número con '12345678' pero no mayúscula", () => {
    render(<PasswordValidator />);
    const input = screen.getByLabelText(/contraseña/i);

    fireEvent.change(input, { target: { value: "12345678" } });

    expect(screen.getByLabelText(/al menos 8 caracteres/i)).toHaveTextContent(
      /^✅/
    );
    expect(screen.getByLabelText(/contiene un número/i)).toHaveTextContent(
      /^✅/
    );
    expect(
      screen.getByLabelText(/contiene una letra mayúscula/i)
    ).toHaveTextContent(/^⬜/);

    expect(
      screen.queryByRole("status", { name: /contraseña válida/i })
    ).not.toBeInTheDocument();
  });

  test("cumple todas las reglas con 'HolaCasa1' y muestra 'Contraseña válida'", () => {
    render(<PasswordValidator />);
    const input = screen.getByLabelText(/contraseña/i);

    fireEvent.change(input, { target: { value: "HolaCasa1" } });

    expect(screen.getByLabelText(/al menos 8 caracteres/i)).toHaveTextContent(
      /^✅/
    );
    expect(screen.getByLabelText(/contiene un número/i)).toHaveTextContent(
      /^✅/
    );
    expect(
      screen.getByLabelText(/contiene una letra mayúscula/i)
    ).toHaveTextContent(/^✅/);

    expect(screen.getByRole("status")).toHaveTextContent(/contraseña válida/i);
  });

  test("con vacío no se cumple nada ni aparece mensaje de válido", () => {
    render(<PasswordValidator />);
    // por defecto está vacío

    expect(screen.getByLabelText(/al menos 8 caracteres/i)).toHaveTextContent(
      /^⬜/
    );
    expect(screen.getByLabelText(/contiene un número/i)).toHaveTextContent(
      /^⬜/
    );
    expect(
      screen.getByLabelText(/contiene una letra mayúscula/i)
    ).toHaveTextContent(/^⬜/);

    expect(
      screen.queryByRole("status", { name: /contraseña válida/i })
    ).not.toBeInTheDocument();
  });
});
