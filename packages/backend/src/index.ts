import express from "express";
import cors from "cors";
import { todos } from "./data";
import type { Todo } from "./types";

const app = express();
const PORT = 3001;

app.use(cors());
app.use((_req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});
app.use(express.json());

app.get("/todos", (_req, res) => {
  res.json(todos);
});

app.post("/todos", (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    res.status(400).json({ error: "title is required" });
    return;
  }

  const todo: Todo = {
    id: Math.max(0, ...todos.map((t) => t.id)) + 1,
    title: title.trim(),
    completed: false,
  };

  todos.push(todo);
  res.status(201).json(todo);
});

app.patch("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    res.status(404).json({ error: "todo not found" });
    return;
  }

  if (typeof req.body.completed !== "boolean") {
    res.status(400).json({ error: "completed must be a boolean" });
    return;
  }

  todo.completed = req.body.completed;
  res.json(todo);
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
