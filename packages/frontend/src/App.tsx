import { useEffect, useState } from "react";
import type { Todo } from "./types";

const API_URL = "http://localhost:3001";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  // Load the initial list from the backend.
  useEffect(() => {
    fetch(`${API_URL}/todos`)
      .then((res) => res.json())
      .then((data: Todo[]) => setTodos(data));
  }, []);

  // -------------------------------------------------------------------------
  // TODO (Task 1) — Add a new todo
  //   - Add an <input> for the title and a <button> to submit.
  //   - Track the input value with state.
  //   - On submit, POST to `${API_URL}/todos` and update the list.
  // -------------------------------------------------------------------------

  // -------------------------------------------------------------------------
  // TODO (Task 2) — Toggle a todo
  //   - Add a checkbox to each list item.
  //   - On change, PATCH `${API_URL}/todos/:id` and reflect the new state.
  // -------------------------------------------------------------------------

  return (
    <main>
      <h1>Todos</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </main>
  );
}

export default App;
