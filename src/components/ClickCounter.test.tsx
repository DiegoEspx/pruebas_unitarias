import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ClickCounter from "./ClickCounter";

beforeEach(() => {
  localStorage.clear();
});

describe("ClickCounter", () => {
  test("se renderiza con contador inicial en 0", () => {
    render(<ClickCounter />);
    expect(screen.getByText(/Has hecho clic 0 veces/i)).toBeInTheDocument();
  });

  test("incrementa y guarda en localStorage", async () => {
    render(<ClickCounter />);
    const btn = screen.getByRole("button", { name: /Incrementar/i });
    fireEvent.click(btn);

    expect(screen.getByText(/Has hecho clic 1 veces/i)).toBeInTheDocument();

    // Espera a que useEffect guarde en localStorage
    await waitFor(() => {
      expect(localStorage.getItem("clickCount")).toBe("1");
    });
  });

  test("carga el valor guardado de localStorage", () => {
    localStorage.setItem("clickCount", "5");
    render(<ClickCounter />);
    expect(screen.getByText(/Has hecho clic 5 veces/i)).toBeInTheDocument();
  });
});
