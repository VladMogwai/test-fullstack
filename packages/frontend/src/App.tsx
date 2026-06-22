import { useEffect, useState } from "react";
import type { Todo } from "./types";
import { AddTodoForm } from "./components/AddTodoForm";
import { TodoItem } from "./components/TodoItem";

const API_URL = window.location.hostname === "localhost"
  ? "http://localhost:3001"
  : `${window.location.protocol}//${window.location.hostname.replace(/-\d+\./, "-3001.")}`;


async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    const { error } = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(error);
  }
  return res.json();
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<Todo[]>("/todos")
      .then(setTodos)
      .catch((e) => setError(e.message));
  }, []);

  async function handleAdd(title: string) {
    try {
      const todo = await apiFetch<Todo>("/todos", {
        method: "POST",
        body: JSON.stringify({ title }),
      });
      setTodos((prev) => [...prev, todo]);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function handleToggle(id: number, completed: boolean) {
    try {
      const updated = await apiFetch<Todo>(`/todos/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ completed }),
      });
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <main className="container">
      <h1>Todos</h1>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <AddTodoForm onAdd={handleAdd} />
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} />
        ))}
      </ul>
    </main>
  );
}

export default App;
