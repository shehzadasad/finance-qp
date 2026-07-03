import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Resolve __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define log file path
const logFilePath = path.join(__dirname, "error.log");

// Function to log errors with detailed information
export function logError(error) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${error.stack || error.message}\n`;

  // Append the log message to the log file
  fs.appendFile(logFilePath, logMessage, (err) => {
    if (err) console.error("Error writing to log file:", err);
  });
}
