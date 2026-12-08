# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: blog-app.spec.ts >> Blog Application >> Me Page >> can generate API token
- Location: tests\blog-app.spec.ts:434:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByTestId('generate-token-button')

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - navigation [ref=f1e2]:
    - link "home" [ref=f1e3] [cursor=pointer]:
      - /url: /
    - text: "|"
    - link "blogs" [ref=f1e4] [cursor=pointer]:
      - /url: /blogs
    - text: "|"
    - link "users" [ref=f1e5] [cursor=pointer]:
      - /url: /users
    - text: "|"
    - link "create new" [ref=f1e6] [cursor=pointer]:
      - /url: /blogs/new
    - text: "|"
    - link "me" [ref=f1e7] [cursor=pointer]:
      - /url: /me
    - text: "|"
    - emphasis [ref=f1e8]: Test User logged in
    - button "logout" [ref=f1e9]
  - generic [ref=f1e11]:
    - heading "My Profile" [level=2] [ref=f1e12]
    - paragraph [ref=f1e13]: "Name: Test User"
    - paragraph [ref=f1e14]: "Username: testuser"
    - separator [ref=f1e15]
    - heading "Reading List" [level=3] [ref=f1e16]
    - heading "Unread (0)" [level=4] [ref=f1e17]
    - paragraph [ref=f1e18]: No unread blogs.
    - heading "Read (0)" [level=4] [ref=f1e19]
    - paragraph [ref=f1e20]: No blogs read yet.
    - separator [ref=f1e21]
    - heading "API Token" [level=3] [ref=f1e22]
    - paragraph [ref=f1e24]: No token has been generated yet.
    - button "Generate New Token" [ref=f1e26] [cursor=pointer]
  - generic [ref=f1e31] [cursor=pointer]:
    - button "Open Next.js Dev Tools" [ref=f1e32]
    - generic [ref=f1e36]:
      - button "Open issues overlay" [ref=f1e37]:
        - generic [ref=f1e38]:
          - generic [aria-hidden] [ref=f1e39]: "0"
          - generic [ref=f1e40]: "1"
        - generic [ref=f1e41]: Insight
      - button "Collapse issues badge" [ref=f1e42]
  - alert [ref=f1e45]
```

# Test source

```ts
  339 | 
  340 |       // Wait for page to load and add to reading list
  341 |       await page.waitForSelector('[data-testid="add-to-reading-list-button"]')
  342 | 
  343 |       // Click and wait for the request to complete
  344 |       await Promise.all([
  345 |         page.waitForResponse((response) => response.status() === 200),
  346 |         page.getByTestId("add-to-reading-list-button").click(),
  347 |       ])
  348 | 
  349 |       // Navigate to me page
  350 |       await page.goto("/me")
  351 | 
  352 |       // Should show in unread section
  353 |       await expect(page.getByTestId("unread-section")).toBeVisible()
  354 |       await expect(page.getByTestId("unread-section")).toContainText(
  355 |         "Test Blog",
  356 |       )
  357 |     })
  358 | 
  359 |     test("can mark blog as read", async ({ page }) => {
  360 |       // Create another user to own a blog
  361 |       await createUser("blogowner", "Blog Owner", "password123")
  362 |       await loginUser(page, "blogowner", "password123")
  363 |       await createBlog(page, "Test Blog", "Test Author", "http://test.com")
  364 | 
  365 |       // Login as testuser and add blog to reading list
  366 |       await loginUser(page, "testuser", "testpass123")
  367 |       await page.goto("/blogs")
  368 |       await page.getByRole("link", { name: "Test Blog" }).click()
  369 |       await page.waitForSelector('[data-testid="add-to-reading-list-button"]')
  370 |       // Wait for server action to complete
  371 |       await Promise.all([
  372 |         page.waitForResponse((response) => response.status() === 200),
  373 |         page.getByTestId("add-to-reading-list-button").click(),
  374 |       ])
  375 | 
  376 |       // Go to me page and mark as read
  377 |       await page.goto("/me")
  378 |       await page.waitForSelector('[data-testid^="mark-read-"]', {
  379 |         timeout: 10000,
  380 |       })
  381 | 
  382 |       // Click the first mark as read button
  383 |       const markReadButton = page.locator('[data-testid^="mark-read-"]').first()
  384 |       await markReadButton.click()
  385 | 
  386 |       // Should now show empty unread section
  387 |       await expect(page.getByTestId("no-unread-blogs")).toBeVisible()
  388 |     })
  389 | 
  390 |     test("shows multiple blogs in reading list", async ({ page }) => {
  391 |       // Create another user to own blogs
  392 |       await createUser("blogowner", "Blog Owner", "password123")
  393 |       await loginUser(page, "blogowner", "password123")
  394 |       await createBlog(page, "First Blog", "Author One", "http://first.com")
  395 |       await createBlog(page, "Second Blog", "Author Two", "http://second.com")
  396 | 
  397 |       // Login as testuser and add both blogs to reading list
  398 |       await loginUser(page, "testuser", "testpass123")
  399 | 
  400 |       await page.goto("/blogs")
  401 |       await page.getByRole("link", { name: "First Blog" }).click()
  402 |       await page.waitForSelector('[data-testid="add-to-reading-list-button"]')
  403 |       await Promise.all([
  404 |         page.waitForResponse((response) => response.status() === 200),
  405 |         page.getByTestId("add-to-reading-list-button").click(),
  406 |       ])
  407 | 
  408 |       await page.goto("/blogs")
  409 |       await page.getByRole("link", { name: "Second Blog" }).click()
  410 |       await page.waitForSelector('[data-testid="add-to-reading-list-button"]')
  411 |       await Promise.all([
  412 |         page.waitForResponse((response) => response.status() === 200),
  413 |         page.getByTestId("add-to-reading-list-button").click(),
  414 |       ])
  415 | 
  416 |       // Go to me page
  417 |       await page.goto("/me")
  418 | 
  419 |       // Should show both blogs in unread section
  420 |       const unreadSection = page.getByTestId("unread-section")
  421 |       await expect(unreadSection).toContainText("First Blog")
  422 |       await expect(unreadSection).toContainText("Second Blog")
  423 |     })
  424 | 
  425 |     test("shows API token section", async ({ page }) => {
  426 |       await loginUser(page, "testuser", "testpass123")
  427 |       await page.goto("/me")
  428 | 
  429 |       await expect(page.getByTestId("api-token-section")).toBeVisible()
  430 |       await expect(page.getByTestId("no-token-message")).toBeVisible()
  431 |       await expect(page.getByTestId("generate-token-button")).toBeVisible()
  432 |     })
  433 | 
  434 |     test("can generate API token", async ({ page }) => {
  435 |       await loginUser(page, "testuser", "testpass123")
  436 |       await page.goto("/me")
  437 | 
  438 |       // Generate token
> 439 |       await page.getByTestId("generate-token-button").click()
      |                                                       ^ Error: locator.click: Test timeout of 30000ms exceeded.
  440 | 
  441 |       // Should show the generated token
  442 |       await expect(page.getByTestId("token-display")).toBeVisible()
  443 |       // Token should be visible in a code element
  444 |       const token = await page.getByTestId("api-token").textContent()
  445 |       expect(token).toBeTruthy()
  446 |       expect(token!.length).toBeGreaterThan(10)
  447 |     })
  448 | 
  449 |     test("can regenerate API token", async ({ page }) => {
  450 |       await loginUser(page, "testuser", "testpass123")
  451 |       await page.goto("/me")
  452 | 
  453 |       // Generate first token
  454 |       await page.getByTestId("generate-token-button").click()
  455 |       await page.waitForSelector('[data-testid="api-token"]')
  456 |       const firstToken = await page.getByTestId("api-token").textContent()
  457 | 
  458 |       // Generate new token without reloading
  459 |       await page.getByTestId("generate-token-button").click()
  460 | 
  461 |       // Wait until the token has changed
  462 |       await expect(page.getByTestId("api-token")).not.toHaveText(firstToken!)
  463 |       const secondToken = await page.getByTestId("api-token").textContent()
  464 | 
  465 |       // Tokens should be different
  466 |       expect(firstToken).not.toBe(secondToken)
  467 |       expect(secondToken).toBeTruthy()
  468 |     })
  469 |   })
  470 | })
  471 | 
```