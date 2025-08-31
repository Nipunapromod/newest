import { connectDB } from "./db";
import bcrypt from "bcryptjs";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { username, password } = req.body;
  const db = await connectDB();

  const existing = await db.collection("users").findOne({ username });
  if (existing) return res.status(400).send("User already exists");

  const hashed = await bcrypt.hash(password, 10);
  await db.collection("users").insertOne({ username, password: hashed });

  res.status(200).send("User registered successfully");
}