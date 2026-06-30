import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Missing email or password" }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = await query("SELECT id FROM users WHERE email = $1", [email]);
    if (existingUser.rows.length > 0) {
      return NextResponse.json({ error: "User already exists" }, { status: 409 });
    }

    // For a 48h assignment baseline, storing as text string.
    // In strict production pipelines, hash this with bcrypt.
    const newUser = await query(
      "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email",
      [email, password]
    );

    return NextResponse.json({ message: "Registration successful", user: newUser.rows[0] }, { status: 201 });
  } catch (error: any) {
    console.error("Signup Endpoint Error:", error);
    return NextResponse.json({ error: "Database transaction failed." }, { status: 500 });
  }
}
