# Full-stack Exercise — Candidate Instructions

Welcome, and thanks for taking the time. This is a **live-coding** session: you'll
share your screen and build directly in this repo while we chat. We're far more
interested in **how you think and explain your decisions** than in you finishing
every line. Talk us through your reasoning as you go — trade-offs, alternatives,
and the "why" behind each choice.

There are no trick questions. Ask us anything, look things up as you normally
would, and don't worry about getting everything "perfect".

## The app

A simple todo list:

- **Backend** — Express + TypeScript, with a mocked in-memory list of todos and a
  working `GET /todos` endpoint.
- **Frontend** — React + Vite + TypeScript. `App.tsx` fetches the todos and
  renders each one as a list item (`<li>`).

See [`README.md`](./README.md) for setup and how to run both apps.

## Your tasks

Work through these in order. Each builds on the previous one.

### 1. Create a todo

**Backend** — Add a `POST /todos` endpoint that:

- receives the new todo from the request body,
- creates a todo object and adds it to the in-memory list,
- returns a sensible response.

**Frontend** — In `App.tsx`:

- add an input to type the todo's text and a button to submit it,
- manage the input value with state,
- call your new `POST` endpoint,
- update the rendered list so the new todo appears.

### 2. Mark a todo as complete / incomplete

**Backend** — Add a `PATCH /todos/:id` endpoint that updates a todo's
`completed` property and returns the updated todo.

**Frontend** — Add a checkbox to each list item. Toggling it should send the
`PATCH` request and reflect the new state in the UI (e.g. completed items look
visibly "done").

### 3. Refactor & polish

Imagine you're about to open this as a **real Pull Request** for the team to
review. Tidy it up:

- improve the structure / break things into sensible pieces,
- remove duplication and clarify names,
- handle the obvious failure cases,
- apply enough **CSS** to make the UI clean and presentable (the list, input,
  button, checkboxes, the completed state, and spacing). CSS isn't the main
  focus — "minimally nice and well-structured" is the bar.

## What we care about

- Clear, working frontend ↔ backend integration.
- Sensible React state management and data flow.
- Correct handling of asynchronous requests.
- Semantic, readable markup and code.
- Your ability to **explain** decisions, alternatives, and how you'd take this to
  production.

Expect us to interrupt with questions throughout — that's the point. Good luck,
and have fun with it.
