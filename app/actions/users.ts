"use server"

import { redirect } from "next/navigation"
import bcrypt from "bcryptjs"
import { eq } from "drizzle-orm"
import { db } from "../../db"
import { users } from "../../db/schema"
import { revalidatePath } from "next/cache"
import { randomUUID } from "node:crypto"
import { getCurrentUser } from "../services/session"

export const generateToken = async () => {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }

  await db
    .update(users)
    .set({ token: randomUUID() })
    .where(eq(users.id, user.id))

  revalidatePath("/me")
}

type RegisterState = {
  error: string
  field: "" | "username" | "name" | "password" | "passwordConfirm"
}

export const registerUser = async (
  prevState: RegisterState,
  formData: FormData,
): Promise<RegisterState> => {

  const username = (formData.get("username") as string)?.trim()
  const name = (formData.get("name") as string)?.trim()
  const password = formData.get("password") as string
  const passwordConfirm = formData.get("passwordConfirm") as string

  if (!username || username.length < 4) {
    return { field: "username", error: "Username must be at least 4 characters long" }
  }
  if (!name) {
  return { field: "name", error: "Name is required" }
}
  if (!password || password.length < 4) {
    return { field: "password", error: "Password must be at least 4 characters long" }
  }
  if (password !== passwordConfirm) {
    return { field: "passwordConfirm", error: "Passwords do not match" }
  }

  const [existingUser] = await db
    .select()
    .from(users)
    .where(eq(users.username, username))
    .limit(1)

  if (existingUser) {
    return { field: "username", error: "Username already exists" }
  }

  const passwordHash = await bcrypt.hash(password, 10)

  await db.insert(users).values({ username, name, passwordHash })

  redirect("/login")
}