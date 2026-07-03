import db from "../db.js"; // Import the connection pool
import validator from "validator";
import dotenv from "dotenv";
import { logError } from "../logs/logger.js";

// Load environment variables
dotenv.config();

export const sendEmail = async (req, res) => {
  const connection = await db.getConnection(); // Get a connection from the pool
  try {
    const { email, message, name, origin } = req.body;
    const customerId = email;
    let eventData = {};
    let eventName = "";

    // Validation
    if (
      (origin === "home_page" ||
        origin === "customer_support_page" ||
        origin === "customer_support_page_pi4" ||
        origin === "pay_in_4_page") &&
      (!name || !email || !message || !validator.isEmail(email))
    ) {
      return res.status(400).json({
        success: false,
        status: 400,
        message: "All fields are required, and the email should be valid!",
      });
    }

    if (
      (origin === "pricing_page" || origin === "pricing_page_pi4") &&
      (!email || !validator.isEmail(email))
    ) {
      return res.status(400).json({
        success: false,
        status: 400,
        message: "Email is required, and the email should be valid!",
      });
    }

    // Prepare event data based on origin
    if (
      origin === "home_page" ||
      origin === "customer_support_page" ||
      origin === "customer_support_page_pi4" ||
      origin === "pay_in_4_page"
    ) {
      eventName = "website_lead_message_submitted";
      eventData = { email, origin, name, message };
    } else {
      eventName = "consultation_email_submitted";
      eventData = { email, origin };
    }

    // Check if user exists
    const userQuery = "SELECT id FROM website_leads WHERE email = ?";
    const [userResult] = await connection.query(userQuery, [email]);

    if (userResult.length === 0) {
      // Insert new user
      const insertUserQuery = "INSERT INTO website_leads (email) VALUES (?)";
      const [insertResult] = await connection.query(insertUserQuery, [email]);

      // Insert user contact data
      await insertContactData(
        connection, // Pass the connection
        insertResult.insertId,
        name,
        message,
        customerId,
        eventData,
        eventName,
        origin,
        res
      );
    } else {
      // Insert contact data for existing user
      await insertContactData(
        connection, // Pass the connection
        userResult[0].id,
        name,
        message,
        customerId,
        eventData,
        eventName,
        origin,
        res
      );
    }
  } catch (error) {
    logError(error);
    res.status(500).json({ message: "An unexpected error occurred" });
  } finally {
    connection.release(); // Always release the connection back to the pool
  }
};

// Helper function to insert contact data and handle event
async function insertContactData(
  connection, // Accept the connection as a parameter
  userId,
  name,
  message,
  customerId,
  eventData,
  eventName,
  origin,
  res
) {
  try {
    const insertEmailQuery =
      "INSERT INTO leads_contact_us_emails (user_id, origin, name, message) VALUES (?, ?, ?, ?)";
    await connection.query(insertEmailQuery, [userId, origin, name, message]);

    try {
      await sendContactUsEvent(customerId, eventData, eventName);
      res.status(200).json({
        success: true,
        status: 200,
        message: "Email Sent Successfully!",
      });
    } catch (eventError) {
      logError(eventError);
      res.status(500).json({ message: "Error in sending Email!" });
    }
  } catch (error) {
    logError(error);
    throw error; // re-throw to be handled by the caller
  }
}

// Customer.io Event Functions
const sendContactUsEvent = async (customerId, eventData, eventName) => {
  try {
    const customerExists = await checkCustomerExists(customerId);
    if (!customerExists) {
      await createCustomer(customerId);
    }
    await trackEvent(customerId, eventName, eventData);
  } catch (error) {
    logError(error);
    throw error; // re-throw to be handled by caller
  }
};

async function checkCustomerExists(customerId) {
  try {
    const url = `${process.env.CUSTOMER_IO_GET_CUSTOMERS_URL}?email=${customerId}`;
    const headers = {
      Authorization: `Bearer ${process.env.CUSTOMER_IO_APP_API_KEY}`,
    };
    const response = await fetch(url, { headers });
    const data = await response.json();

    return data.results.length > 0;
  } catch (error) {
    logError(error);
    throw error;
  }
}

async function createCustomer(customerId) {
  try {
    const url = `${process.env.CUSTOMER_IO_URL}/${customerId}`;
    const body = JSON.stringify({
      email: customerId,
      created_at: Math.floor(Date.now() / 1000),
    });
    const headers = {
      Authorization: `Basic ${Buffer.from(
        `${process.env.CUSTOMER_IO_SITE_ID}:${process.env.CUSTOMER_IO_API_KEY}`
      ).toString("base64")}`,
      "Content-Type": "application/json",
    };

    const response = await fetch(url, { method: "PUT", headers, body });
    if (!response.ok) {
      throw new Error(`Error creating customer: ${await response.text()}`);
    }
  } catch (error) {
    logError(error);
    throw error;
  }
}

async function trackEvent(customerId, eventName, eventData) {
  try {
    const url = `${process.env.CUSTOMER_IO_URL}/${customerId}/events`;
    const body = JSON.stringify({ name: eventName, data: eventData });
    const headers = {
      Authorization: `Basic ${Buffer.from(
        `${process.env.CUSTOMER_IO_SITE_ID}:${process.env.CUSTOMER_IO_API_KEY}`
      ).toString("base64")}`,
      "Content-Type": "application/json",
    };

    const response = await fetch(url, { method: "POST", headers, body });
    if (!response.ok) {
      throw new Error(`Error triggering event: ${await response.text()}`);
    }
  } catch (error) {
    logError(error);
    throw error;
  }
}
