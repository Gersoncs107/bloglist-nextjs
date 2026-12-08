# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: blog-app.spec.ts >> Blog Application >> Me Page >> shows reading list with unread blog
- Location: tests\blog-app.spec.ts:329:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForSelector: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('[data-testid="add-to-reading-list-button"]') to be visible

```

# Page snapshot

```yaml
- generic [active] [ref=f3e1]:
  - navigation [ref=f3e2]:
    - link "home" [ref=f3e3] [cursor=pointer]:
      - /url: /
    - text: "|"
    - link "blogs" [ref=f3e4] [cursor=pointer]:
      - /url: /blogs
    - text: "|"
    - link "users" [ref=f3e5] [cursor=pointer]:
      - /url: /users
    - text: "|"
    - link "create new" [ref=f3e6] [cursor=pointer]:
      - /url: /blogs/new
    - text: "|"
    - link "me" [ref=f3e7] [cursor=pointer]:
      - /url: /me
    - text: "|"
    - emphasis [ref=f3e8]: Test User logged in
    - button "logout" [ref=f3e9]
  - generic [ref=f3e10]:
    - link "← Back to blogs" [ref=f3e11] [cursor=pointer]:
      - /url: /blogs
    - article [ref=f3e12]:
      - heading "Test Blog" [level=1] [ref=f3e13]
      - paragraph [ref=f3e14]: by Test Author
      - paragraph [ref=f3e15]:
        - link "http://test.com" [ref=f3e16] [cursor=pointer]:
          - /url: http://test.com
      - generic [ref=f3e17]:
        - generic [ref=f3e18]: 0 likes
        - button "Add Like" [ref=f3e20] [cursor=pointer]
        - button "Add to Reading List" [ref=f3e22] [cursor=pointer]
  - generic [ref=f3e27] [cursor=pointer]:
    - button "Open Next.js Dev Tools" [ref=f3e28]
    - generic [ref=f3e32]:
      - button "Open issues overlay" [ref=f3e33]:
        - generic [ref=f3e34]:
          - generic [aria-hidden] [ref=f3e35]: "0"
          - generic [ref=f3e36]: "1"
        - generic [ref=f3e37]: Insight
      - button "Collapse issues badge" [ref=f3e38]
  - alert [ref=f3e41]: Test Blog
```

# Test source

```ts
  241 | 
  242 |       await page.goto("/blogs")
  243 | 
  244 |       // Click on the blog title to view it
  245 |       const blogLink = page.getByRole("link", { name: "Test Blog" })
  246 |       await blogLink.click()
  247 | 
  248 |       // Should navigate to the blog's detail page
  249 |       await page.waitForURL(/\/blogs\/\d+/)
  250 |       await expect(page.getByTestId("blog-detail")).toBeVisible()
  251 |       await expect(page.getByTestId("blog-title")).toContainText("Test Blog")
  252 |       await expect(page.getByTestId("blog-author")).toContainText("Test Author")
  253 |     })
  254 | 
  255 |     test("blogs can be filtered", async ({ page }) => {
  256 |       await loginUser(page, "testuser", "testpass123")
  257 | 
  258 |       // Create blogs with different titles
  259 |       await createBlog(page, "React Tutorial", "Author One", "http://react.com")
  260 |       await createBlog(page, "Node.js Guide", "Author Two", "http://node.com")
  261 |       await createBlog(
  262 |         page,
  263 |         "React Advanced",
  264 |         "Author Three",
  265 |         "http://react-adv.com",
  266 |       )
  267 | 
  268 |       await page.goto("/blogs")
  269 | 
  270 |       const blogsList = page.getByTestId("blogs-list")
  271 | 
  272 |       // All blogs should be visible initially
  273 |       await expect(blogsList).toContainText("React Tutorial")
  274 |       await expect(blogsList).toContainText("Node.js Guide")
  275 |       await expect(blogsList).toContainText("React Advanced")
  276 | 
  277 |       // Filter by "React"
  278 |       await page.getByTestId("filter-input").fill("React")
  279 |       await page.getByTestId("search-button").click()
  280 | 
  281 |       // Only React blogs should be visible
  282 |       await expect(blogsList).toContainText("React Tutorial")
  283 |       await expect(blogsList).toContainText("React Advanced")
  284 |       await expect(blogsList).not.toContainText("Node.js Guide")
  285 |     })
  286 | 
  287 |     test("blog shows like count", async ({ page }) => {
  288 |       await loginUser(page, "testuser", "testpass123")
  289 |       await createBlog(page, "Test Blog", "Test Author", "http://testblog.com")
  290 | 
  291 |       await page.goto("/blogs")
  292 | 
  293 |       // Should show 0 likes initially
  294 |       const blogsList = page.getByTestId("blogs-list")
  295 |       await expect(blogsList).toContainText("0 likes")
  296 |     })
  297 |   })
  298 | 
  299 |   test.describe("Me Page", () => {
  300 |     test.beforeEach(async () => {
  301 |       await createUser("testuser", "Test User", "testpass123")
  302 |     })
  303 | 
  304 |     test("redirects to login if not authenticated", async ({ page }) => {
  305 |       await page.goto("/me")
  306 | 
  307 |       // Should redirect to login page
  308 |       await expect(page).toHaveURL("/login")
  309 |     })
  310 | 
  311 |     test("shows user profile information", async ({ page }) => {
  312 |       await loginUser(page, "testuser", "testpass123")
  313 |       await page.goto("/me")
  314 | 
  315 |       // Should show user information
  316 |       await expect(page.getByTestId("user-profile")).toBeVisible()
  317 |       await expect(page.getByTestId("user-name")).toContainText("Test User")
  318 |       await expect(page.getByTestId("user-username")).toContainText("testuser")
  319 |     })
  320 | 
  321 |     test("shows empty reading list message", async ({ page }) => {
  322 |       await loginUser(page, "testuser", "testpass123")
  323 |       await page.goto("/me")
  324 | 
  325 |       await expect(page.getByTestId("reading-list-section")).toBeVisible()
  326 |       await expect(page.getByTestId("empty-reading-list")).toBeVisible()
  327 |     })
  328 | 
  329 |     test("shows reading list with unread blog", async ({ page }) => {
  330 |       // Create another user to own a blog
  331 |       await createUser("blogowner", "Blog Owner", "password123")
  332 |       await loginUser(page, "blogowner", "password123")
  333 |       await createBlog(page, "Test Blog", "Test Author", "http://test.com")
  334 | 
  335 |       // Login as testuser and add blog to reading list
  336 |       await loginUser(page, "testuser", "testpass123")
  337 |       await page.goto("/blogs")
  338 |       await page.getByRole("link", { name: "Test Blog" }).click()
  339 | 
  340 |       // Wait for page to load and add to reading list
> 341 |       await page.waitForSelector('[data-testid="add-to-reading-list-button"]')
      |                  ^ Error: page.waitForSelector: Test timeout of 30000ms exceeded.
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
  439 |       await page.getByTestId("generate-token-button").click()
  440 | 
  441 |       // Should show the generated token
```