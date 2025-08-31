import { connectDB } from "./db";
import bcrypt from "bcryptjs";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { username, password } = req.body;
  const db = await connectDB();

  const user = await db.collection("users").findOne({ username });
  if (!user) return res.status(400).send("Invalid username or password");

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return res.status(400).send("Invalid username or password");

  res.status(200).send("Login successful");
}