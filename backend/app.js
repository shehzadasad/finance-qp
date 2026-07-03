import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cors from "cors";
import pool from "./db.js"; // Import the connection pool
import emailRoutes from "./routes/emailRoutes.js";
import { logError } from "./logs/logger.js";

dotenv.config();

const app = express();
app.use(express.json()); // Middleware to parse JSON

// Security middlewares
app.use(helmet()); // Secure HTTP headers

const allowedOrigins = ["https://harvv.com", "https://payin4.com"];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Handle preflight requests
app.options("*", cors());

// Rate limiting middleware (preventing DoS attacks)
// const limiter = rateLimit({
//   windowMs: 1 * 60 * 1000, // 1 minute
//   max: 10, // limit each IP to 10 requests per window
//   message: {
//     success: false,
//     status: 429,
//     message: "Too many requests, please try again later.",
//   },
// });
// app.use(limiter);

// Import routes
app.use("/api/emails", emailRoutes);

// Test DB connection
const testDbConnection = async () => {
  try {
    await pool.getConnection(); // Get a connection from the pool to test
    console.log("Database connected successfully.");
  } catch (err) {
    logError(err);
    console.error("Database connection failed:", err);
    process.exit(1); // Exit the application if DB connection fails
  }
};

// Start the server and verify DB connection
const PORT = process.env.PORT || 3001;

const startServer = async () => {
  await testDbConnection(); // Test the DB connection before starting the server
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

startServer(); // Start the server
