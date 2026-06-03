import express from "express";
import cors from "cors";
import { todos } from "./data";
// import type { Todo } from "./types"; // You'll likely want this.

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

/**
 * GET /todos
 * Returns the full list of todos.
 * This endpoint is already implemented for you.
 */
app.get("/todos", (_req, res) => {
  res.json(todos);
});

// ---------------------------------------------------------------------------
// TODO (Task 1) — Create a todo
//
//   POST /todos
//   - Read the new todo's title from the request body.
//   - Decide how to generate the `id` and what `completed` starts as.
//   - Push the new todo into the `todos` array.
//   - Respond with an appropriate status code and the created todo.
//
//   Things worth thinking about (and explaining): input validation,
//   the right HTTP status code, and what the response body should contain.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// TODO (Task 2) — Toggle a todo's completed state
//
//   PATCH /todos/:id
//   - Find the todo by id.
//   - Update its `completed` value from the request body.
//   - Respond with the updated todo.
//   - Handle the case where the todo doesn't exist.
// ---------------------------------------------------------------------------

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
