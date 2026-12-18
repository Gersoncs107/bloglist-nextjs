"use client"

import { signIn } from "next-auth/react"
import Link from "next/link"
import { useNotification } from "@/app/components/NotificationContext"
import { useRouter } from "next/navigation"
import { useState, useSyncExternalStore } from "react"

export default function LoginPage() {
  const { showNotification } = useNotification()
  const router = useRouter()
  const [error, setError] = useState("")

  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
  e.preventDefault()
      const formData = new FormData(e.currentTarget)

      const credentials = {
        username: formData.get("username"),
        password: formData.get("password"),
        redirect: false as const,
      }

  let result = await signIn("credentials", credentials)

    if (result?.error && result.error !== "CredentialsSignin") {
    result = await signIn("credentials", credentials)
  }

  if (result?.error) {
    setError("Invalid username or password")
  } else {
    showNotification("Logged in successfully", "success")
    router.push("/")
    router.refresh()
  }
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="mb-4 text-2xl font-bold">Login</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm font-medium">
          Username
          <input
            type="text"
            name="username"
            required
            className="mt-1 block w-full rounded border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
        </label>

        <label className="block text-sm font-medium">
          Password
          <input
            type="password"
            name="password"
            required
            className="mt-1 block w-full rounded border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
        </label>

        {error && (
          <p data-testid="error-message" role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          data-testid="login-button"
          type="submit"
          disabled={!hydrated}
          className="w-full cursor-pointer rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Login
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-500">
        No account?{" "}
        <Link href="/register" className="text-blue-600 hover:underline">
          Register
        </Link>
      </p>
    </div>
  )
}