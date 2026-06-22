"use client";

import type { Todo } from "../types";

interface Props {
  todo: Todo;
  onToggle: (id: number, completed: boolean) => Promise<void>;
}

export function TodoItem({ todo, onToggle }: Props) {
  return (
    <li className={`todo-item${todo.completed ? " todo-item--done" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={(e) => onToggle(todo.id, e.target.checked)}
      />
      <span>{todo.title}</span>
    </li>
  );
}
