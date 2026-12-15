
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
const taskRoutes = require("./routes/taskRoutes");
const errorHandler = require("./middleware/errorMiddleware");

app.use("/api/tasks", taskRoutes);
app.use(errorHandler);

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Task Management API is running!"
    });
});

// Start server only after database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();
