const express = require("express");

const router = express.Router();

const { createTask, getTasks, getTaskById, updateTask, deleteTask, getTaskStats  } = require("../controllers/taskController");

// Create a new task
router.post("/", createTask);

// Get all tasks
router.get("/", getTasks);

// Get task statistics
router.get("/stats", getTaskStats);

// Get a single task by ID
router.get("/:id", getTaskById);

// Update an existing task
router.patch("/:id", updateTask);

// Delete a task
router.delete("/:id", deleteTask);

module.exports = router;