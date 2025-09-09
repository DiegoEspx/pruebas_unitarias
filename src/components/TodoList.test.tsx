import { render, screen, fireEvent, within } from "@testing-library/react";
import TodoList from "./TodoList";

describe("TodoList (básico)", () => {
  test("se renderiza con input, botón y estado vacío", () => {
    render(<TodoList />);

    expect(screen.getByRole("heading", { name: /lista de tareas/i })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /nueva tarea/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /agregar/i })).toBeInTheDocument();
    expect(screen.getByTestId("empty-state")).toHaveTextContent(/no hay tareas/i);
  });

  test("agrega una tarea al hacer clic en 'Agregar'", () => {
    render(<TodoList />);
    const input = screen.getByRole("textbox", { name: /nueva tarea/i });
    const addBtn = screen.getByRole("button", { name: /agregar/i });

    fireEvent.change(input, { target: { value: "Estudiar pruebas" } });
    fireEvent.click(addBtn);

    expect(screen.queryByTestId("empty-state")).not.toBeInTheDocument();
    expect(screen.getByText(/estudiar pruebas/i)).toBeInTheDocument();
  });

  test("elimina una tarea al hacer clic en 'Eliminar'", () => {
    render(<TodoList />);
    const input = screen.getByRole("textbox", { name: /nueva tarea/i });
    const addBtn = screen.getByRole("button", { name: /agregar/i });

    // Agregar
    fireEvent.change(input, { target: { value: "Tarea 1" } });
    fireEvent.click(addBtn);

    const deleteBtn = screen.getByRole("button", { name: /eliminar tarea 1/i });
    fireEvent.click(deleteBtn);

    expect(screen.queryByText(/tarea 1/i)).not.toBeInTheDocument();
    expect(screen.getByTestId("empty-state")).toBeInTheDocument();
  });

  test("muestra correctamente múltiples tareas", () => {
    render(<TodoList />);
    const input = screen.getByRole("textbox", { name: /nueva tarea/i });
    const addBtn = screen.getByRole("button", { name: /agregar/i });

    fireEvent.change(input, { target: { value: "Tarea A" } });
    fireEvent.click(addBtn);
    fireEvent.change(input, { target: { value: "Tarea B" } });
    fireEvent.click(addBtn);

    const list = screen.getByRole("list", { name: /lista de tareas/i });
    const items = within(list).getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(screen.getByText(/tarea a/i)).toBeInTheDocument();
    expect(screen.getByText(/tarea b/i)).toBeInTheDocument();
  });

  test("no agrega tareas vacías o solo con espacios", () => {
    render(<TodoList />);
    const input = screen.getByRole("textbox", { name: /nueva tarea/i });
    const addBtn = screen.getByRole("button", { name: /agregar/i });

    fireEvent.change(input, { target: { value: "   " } });
    fireEvent.click(addBtn);

    expect(screen.getByTestId("empty-state")).toBeInTheDocument();
  });
});
