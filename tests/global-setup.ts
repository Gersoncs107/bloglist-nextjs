import { chromium, type FullConfig } from "@playwright/test"

const routes = [
  "/", "/login", "/register", "/blogs", "/blogs/new",
  "/blogs/0", "/users", "/users/warmup", "/me",
]

export default async function globalSetup(config: FullConfig) {
  const baseURL = config.projects[0].use.baseURL ?? "http://localhost:3000"

  const browser = await chromium.launch()
  const page = await browser.newPage()
  for (const route of routes) {
    const start = Date.now()
    await page.goto(`${baseURL}${route}`, { waitUntil: "load", timeout: 180_000 })
    console.log(`warm-up ${route}: ${Date.now() - start} ms`)
  }
  await browser.close()

  // compila as rotas de teste e acorda o banco
  await fetch(`${baseURL}/api/testing/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "warmup", name: "Warm Up", password: "warmup123" }),
  })
  await fetch(`${baseURL}/api/testing/reset`, { method: "DELETE" })
}