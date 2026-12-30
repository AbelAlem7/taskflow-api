# TaskFlow API

A task management REST API built using Node.js.

## Project Description

TaskFlow API is a backend project developed to practice server-side programming, HTTP communication, API development, and network fundamentals.

## Technologies Used

- Node.js
- JavaScript (ES Modules)
- HTTP
- JSON
- nanoid

## Requirements

- Node.js installed
- npm installed

## Installation

Clone the repository:

```bash
git clone https://github.com/AbelAlem7/taskflow-api
cd taskflow-api
```

Install dependencies:

```bash
npm install
```

## Running the Server

Development mode:

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

The server runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint  | Description                     |
| ------ | --------- | ------------------------------- |
| GET    | `/`       | Welcome message                 |
| GET    | `/health` | Check server health             |
| GET    | `/hello`  | Example of a not-found response |

## Running the Fetch Todos Lab

```bash
node week1/labs/fetch-todos.js
```

---

## Week 02: CLI Task Manager

A command-line task manager that stores tasks persistently in a JSON file.

### Available Commands

**1. Add a task**

```bash
npm run cli -- add "Write report"
```

**2. List all tasks**

```bash
npm run cli -- list
```

**3. Filter tasks by status**

```bash
npm run cli -- list todo
npm run cli -- list done
```

**4. Mark a task as done**

```bash
npm run cli -- done <task-id>
```

**5. Delete a task**

```bash
npm run cli -- delete <task-id>
```

### Task Structure

Each task contains:

- `id` – Unique task identifier
- `title` – Task description
- `status` – todo, in-progress, or done
- `priority` – low, medium, or high
- `createdAt` – Task creation date and time

### Data Persistence

Tasks are stored in `data/tasks.json` using JSON file operations.

The application uses asynchronous file operations and temporary files to safely save task data.

The generated task data file is excluded from Git using `.gitignore`.

### Utility Functions

The project includes reusable helper functions:

- `filterByStatus()` – Filters tasks by status.
- `sortByDate()` – Sorts tasks by creation date.
- `countByStatus()` – Counts tasks in each status.
- `paginate()` – Returns tasks for a specific page.
