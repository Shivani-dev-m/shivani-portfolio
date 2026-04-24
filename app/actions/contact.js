"use server";

import pool from "@/lib/db";

export async function saveMessage({ name, email, message }) {
  if (!name || !email || !message) {
    return { success: false, error: "All fields are required" };
  }

  const emailRegex = /\S+@\S+\.\S+/;
  if (!emailRegex.test(email)) {
    return { success: false, error: "Invalid email address" };
  }

  try {
    const result = await pool.query(
      `INSERT INTO contacts (name, email, message, created_at)
       VALUES ($1, $2, $3, NOW())
       RETURNING id, name, email, created_at`,
      [name.trim(), email.trim(), message.trim()],
    );

    return { success: true, data: result.rows[0] };
  } catch (err) {
    console.error("DB Error:", err.message);
    return { success: false, error: "Something went wrong. Please try again." };
  }
}
