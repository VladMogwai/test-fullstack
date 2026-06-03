import type { Todo } from "./types";

// In-memory mock "database". Resets every time the server restarts.
// This is intentional for the exercise — no real persistence required.
export const todos: Todo[] = [
  { id: 1, title: "Learn React", completed: true },
  { id: 2, title: "Build a todo app", completed: false },
  { id: 3, title: "Prepare for the interview", completed: false },
];
