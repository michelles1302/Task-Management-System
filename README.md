# Task Management System API

A RESTful Task Management API built using Node.js, Express.js, MongoDB, and Mongoose. It allows users to create, retrieve, update, delete, filter, search, and manage tasks.

## Features

- Create, retrieve, update, and delete tasks.
- Filter tasks by status and priority.
- Search tasks by title.
- Sort tasks by selected fields.
- Pagination support.
- Task statistics.
- Input validation using Mongoose.
- Centralized error-handling middleware.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Postman

## Project Structure

```text
Task-Management-System/
├── config/
│   └── db.js
├── controllers/
│   └── taskController.js
├── middleware/
│   └── errorMiddleware.js
├── models/
│   └── taskModel.js
├── routes/
│   └── taskRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/michelles1302/Task-Management-System.git
   ```

2. Navigate to the project folder:

   ```bash
   cd Task-Management-System
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory:

   ```env
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/TaskManagementDB
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

The API will run at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Retrieve task statistics |

## Query Parameters

The GET `/api/tasks` endpoint supports:

- `status` – Filter by task status.
- `priority` – Filter by priority.
- `search` – Search by task title.
- `sortBy` – Sort by a selected field.
- `order` – Choose `asc` or `desc`.
- `page` – Select the page number.
- `limit` – Set the number of tasks per page.

Example:

```text
/api/tasks?status=Pending&priority=High&page=1&limit=5
```

## Task Fields

| Field | Type | Description |
|---|---|---|
| title | String | Required task title |
| description | String | Optional description |
| status | String | Pending, In Progress, Completed |
| priority | String | Low, Medium, High |
| dueDate | Date | Optional due date |
| createdAt | Date | Automatically generated |
| updatedAt | Date | Automatically updated |

## AI Assistance

AI tools were used for learning support, code explanations, debugging assistance, and documentation guidance. The implementation and API behavior were tested locally using Postman.

