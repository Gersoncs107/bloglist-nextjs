import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { eq } from "drizzle-orm"
import { db } from "@/db"
import { users } from "@/db/schema"

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    )
  }

  const body = await request.json().catch(() => null)

  const username = typeof body?.username === "string" ? body.username.trim() : ""
  const name = typeof body?.name === "string" ? body.name.trim() : ""
  const password = typeof body?.password === "string" ? body.password : ""

  if (username.length < 4 || !name || password.length < 4) {
    return NextResponse.json(
      { error: "username and password need at least 4 characters, and name is required" },
      { status: 400 },
    )
  }

  const [existingUser] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.username, username))
    .limit(1)

  if (existingUser) {
    return NextResponse.json({ error: "Username already exists" }, { status: 409 })
  }

  const passwordHash = await bcrypt.hash(password, 10)

  const [user] = await db
    .insert(users)
    .values({ username, name, passwordHash })
    .returning({ id: users.id, username: users.username, name: users.name })

  return NextResponse.json(user, { status: 201 })
}
