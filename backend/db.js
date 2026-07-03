import mysql from "mysql2/promise"; // Use the promise-based API
import dotenv from "dotenv";
import { logError } from "./logs/logger.js";

// Load environment variables
dotenv.config();

// Create a connection pool with options
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  waitForConnections: true, // Wait for available connections
  connectionLimit: 100, // Maximum number of connections to create at once
  queueLimit: 0, // Unlimited connection requests will be queued
});

// Function to connect to the database
const connectToDatabase = async () => {
  try {
    const connection = await pool.getConnection(); // Get a connection from the pool
    console.log("Connected to MySQL database");
    connection.release(); // Release the connection back to the pool
  } catch (err) {
    logError(err);
    console.error("Database connection failed:", err.stack);
  }
};

// Connect to the database on startup
connectToDatabase();

// Gracefully handle application shutdown
const shutdown = async () => {
  try {
    await pool.end(); // Close all connections in the pool
    console.log("MySQL pool closed");
  } catch (err) {
    logError(err);
    console.error("Error closing MySQL pool:", err);
  }
};

process.on("SIGINT", shutdown); // Handle SIGINT signal (Ctrl+C)
process.on("SIGTERM", shutdown); // Handle SIGTERM signal (for deployment environments)

export default pool; // Export the pool for use in other modules
