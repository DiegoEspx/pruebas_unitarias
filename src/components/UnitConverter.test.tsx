import { render, screen, fireEvent } from "@testing-library/react";
import UnitConverter from "./UnitConverter";

describe("UnitConverter", () => {
  test("renderiza el formulario con título, inputs y botón", () => {
    render(<UnitConverter />);
    expect(
      screen.getByRole("heading", { name: /conversor de unidades/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("spinbutton", { name: /celsius/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /convertir/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: /fahrenheit/i })
    ).toBeInTheDocument();
  });

  test("convierte un valor positivo (25°C → 77°F)", () => {
    render(<UnitConverter />);
    const celsiusInput = screen.getByRole("spinbutton", { name: /celsius/i });
    const button = screen.getByRole("button", { name: /convertir/i });
    const fahrenheitInput = screen.getByRole("textbox", {
      name: /fahrenheit/i,
    });

    fireEvent.change(celsiusInput, { target: { value: "25" } });
    fireEvent.click(button);

    expect(fahrenheitInput).toHaveValue("77.00");
  });

  test("convierte un valor negativo (-40°C → -40°F)", () => {
    render(<UnitConverter />);
    const celsiusInput = screen.getByRole("spinbutton", { name: /celsius/i });
    const button = screen.getByRole("button", { name: /convertir/i });
    const fahrenheitInput = screen.getByRole("textbox", {
      name: /fahrenheit/i,
    });

    fireEvent.change(celsiusInput, { target: { value: "-40" } });
    fireEvent.click(button);

    expect(fahrenheitInput).toHaveValue("-40.00"); // Caso especial: -40 es igual en ambas escalas
  });

  test("convierte cero (0°C → 32°F)", () => {
    render(<UnitConverter />);
    const celsiusInput = screen.getByRole("spinbutton", { name: /celsius/i });
    const button = screen.getByRole("button", { name: /convertir/i });
    const fahrenheitInput = screen.getByRole("textbox", {
      name: /fahrenheit/i,
    });

    fireEvent.change(celsiusInput, { target: { value: "0" } });
    fireEvent.click(button);

    expect(fahrenheitInput).toHaveValue("32.00");
  });
});
