---
title: "Lecture 24: Response Generation using Templates"
tags:
  - EJS
  - Templates
  - Server-Side Rendering
  - Express
  - XSS
---

# Lecture 24: Response Generation using Templates

So far, when your Express routes sent HTML, it was probably a single hard-coded string.
Real applications need to build HTML pages dynamically — inserting a logged-in user's
name, listing database records, showing an error message next to a form field. This
lecture covers **template engines**, the tools that let the server generate HTML by
filling in reusable templates with real data, using **EJS** as the primary example.

## In This Lecture

- Recap the difference between server-side rendering (SSR) and client-side rendering
- Understand what a template engine is and see EJS in action
- Pass data from an Express route into a view and interpolate it into HTML
- Use loops, conditionals, partials/includes, and layouts inside templates
- Understand output escaping (basic XSS prevention), form redisplay, and flash messages
- Build real login and registration forms in EJS, and wire them up to session-based
  authentication and authorization

## SSR vs. Client-Side Rendering: A Recap

You've already seen these two approaches to building a web page's content; here's a quick
recap before we go further.

**Server-side rendering (SSR)** means the *server* builds the complete HTML page —
including the actual data — and sends it to the browser ready to display. The browser
doesn't need to run extra JavaScript to see the content; it just renders the HTML it
received.

**Client-side rendering (CSR)** means the server sends a mostly-empty HTML page along
with JavaScript, and the *browser* runs that JavaScript (often fetching data from an API)
to build the visible content after the page loads. This is how single-page applications
built with React work — you'll cover that approach later in this course.

<div class="cu-svg-diagram" markdown>
<svg viewBox="0 0 760 470" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="l24-ssr-arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="var(--cu-muted)"/></marker>
  </defs>
  <rect x="20" y="10" width="340" height="440" rx="12" fill="none" stroke="var(--cu-border-soft)" stroke-width="1.5" stroke-dasharray="6 4"/>
  <text x="190" y="35" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-weight="700" font-size="13" fill="var(--cu-text)">Server-Side Rendering</text>
  <rect x="400" y="10" width="340" height="440" rx="12" fill="none" stroke="var(--cu-border-soft)" stroke-width="1.5" stroke-dasharray="6 4"/>
  <text x="570" y="35" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-weight="700" font-size="13" fill="var(--cu-text)">Client-Side Rendering</text>
  <line x1="190" y1="130" x2="190" y2="153" stroke="var(--cu-muted)" stroke-width="2" marker-end="url(#l24-ssr-arrow)"/>
  <line x1="190" y1="230" x2="190" y2="253" stroke="var(--cu-muted)" stroke-width="2" marker-end="url(#l24-ssr-arrow)"/>
  <line x1="190" y1="330" x2="190" y2="353" stroke="var(--cu-muted)" stroke-width="2" marker-end="url(#l24-ssr-arrow)"/>
  <line x1="570" y1="130" x2="570" y2="153" stroke="var(--cu-muted)" stroke-width="2" marker-end="url(#l24-ssr-arrow)"/>
  <line x1="570" y1="230" x2="570" y2="253" stroke="var(--cu-muted)" stroke-width="2" marker-end="url(#l24-ssr-arrow)"/>
  <line x1="570" y1="330" x2="570" y2="353" stroke="var(--cu-muted)" stroke-width="2" marker-end="url(#l24-ssr-arrow)"/>
  <rect x="50" y="55" width="280" height="75" rx="10" fill="#2B2B7A"/>
  <text x="190" y="97" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-weight="700" font-size="12.5" fill="#FFFFFF">Browser requests page</text>
  <rect x="50" y="155" width="280" height="75" rx="10" fill="#1C7293"/>
  <text x="190" y="188" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-weight="700" font-size="12.5" fill="#FFFFFF">Server fetches data</text>
  <text x="190" y="206" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-size="11" fill="#D2EEF5">from database</text>
  <rect x="50" y="255" width="280" height="75" rx="10" fill="#6C4FF5"/>
  <text x="190" y="288" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-weight="700" font-size="12.5" fill="#FFFFFF">Server fills template</text>
  <text x="190" y="306" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-size="11" fill="#E8E3FF">with data</text>
  <rect x="50" y="355" width="280" height="75" rx="10" fill="#3FA66B"/>
  <text x="190" y="388" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-weight="700" font-size="12.5" fill="#FFFFFF">Complete HTML sent</text>
  <text x="190" y="406" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-size="11" fill="#E3F7EB">to browser</text>
  <rect x="430" y="55" width="280" height="75" rx="10" fill="#2B2B7A"/>
  <text x="570" y="97" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-weight="700" font-size="12.5" fill="#FFFFFF">Browser requests page</text>
  <rect x="430" y="155" width="280" height="75" rx="10" fill="#1C7293"/>
  <text x="570" y="188" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-weight="700" font-size="12.5" fill="#FFFFFF">Server sends near-empty</text>
  <text x="570" y="206" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-size="11" fill="#D2EEF5">HTML + JS bundle</text>
  <rect x="430" y="255" width="280" height="75" rx="10" fill="#6C4FF5"/>
  <text x="570" y="288" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-weight="700" font-size="12.5" fill="#FFFFFF">Browser runs JS,</text>
  <text x="570" y="306" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-size="11" fill="#E8E3FF">fetches data from API</text>
  <rect x="430" y="355" width="280" height="75" rx="10" fill="#3FA66B"/>
  <text x="570" y="388" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-weight="700" font-size="12.5" fill="#FFFFFF">JS builds HTML</text>
  <text x="570" y="406" text-anchor="middle" font-family="Calibri, Arial, sans-serif" font-size="11" fill="#E3F7EB">in the browser</text>
</svg>
</div>

This lecture is entirely about the SSR side: how Express, using a template engine,
generates full HTML pages on the server.

## What Is a Template Engine?

A **template engine** is a library that lets you write HTML files with special
placeholders and logic (loops, conditionals) embedded inside them. At request time, the
engine takes your template file, combines it with real data, and produces plain HTML to
send back to the browser. A template file with placeholders is usually called a **view**.

Popular template engines include:

- **EJS** (Embedded JavaScript) — lets you write actual JavaScript inside `<% %>` tags,
  right alongside your HTML. This is our primary example.
- **Pug** (formerly Jade) — uses indentation instead of HTML tags, more compact but a
  different syntax to learn.
- **Handlebars** — a "logic-light" engine that intentionally limits what you can put in a
  template, encouraging you to keep logic in your route handlers.
- **Django templates** — the built-in template language for Python's Django framework;
  conceptually very similar to EJS/Handlebars, just from a different ecosystem.

### Setting Up EJS

```bash
npm install ejs
```

```javascript
const express = require("express");
const app = express();

app.set("view engine", "ejs"); // tells Express to use EJS
app.set("views", "./views");   // folder where your .ejs files live (default is "views")
```

Express will now look for files ending in `.ejs` inside the `views` folder whenever you
call `res.render()`.

## Passing Data to Views and Interpolation

You send data to a view using `res.render(viewName, dataObject)`. Inside the template,
you access that data using EJS tags.

```javascript
app.get("/profile", (req, res) => {
  res.render("profile", {
    username: "Ayesha",
    joinYear: 2023,
  });
});
```

```html
<!-- views/profile.ejs -->
<!DOCTYPE html>
<html>
<head><title>Profile</title></head>
<body>
  <h1>Welcome, <%= username %>!</h1>
  <p>Member since <%= joinYear %>.</p>
</body>
</html>
```

`<%= expression %>` is **interpolation** — it evaluates the JavaScript expression inside
and inserts the result into the HTML, automatically **escaping** it (more on why that
matters below).

## Loops and Conditionals

EJS tags without the `=` sign — just `<% %>` — run raw JavaScript without inserting
anything, which is exactly what you need for control flow like loops and `if` statements.

```javascript
app.get("/products", (req, res) => {
  res.render("products", {
    products: [
      { name: "Notebook", price: 3.5, inStock: true },
      { name: "Pen", price: 1.0, inStock: false },
    ],
  });
});
```

```html
<!-- views/products.ejs -->
<h1>Our Products</h1>

<% if (products.length === 0) { %>
  <p>No products available.</p>
<% } else { %>
  <ul>
    <% products.forEach(function(product) { %>
      <li>
        <%= product.name %> — $<%= product.price.toFixed(2) %>
        <% if (product.inStock) { %>
          <span class="in-stock">In Stock</span>
        <% } else { %>
          <span class="out-of-stock">Out of Stock</span>
        <% } %>
      </li>
    <% }) %>
  </ul>
<% } %>
```

Notice how the `<% %>` tags (for the `if`/`forEach` logic) and `<%= %>` tags (for
inserting values) work together to mix real JavaScript control flow directly into the
HTML structure.

## Partials/Includes and Layouts

As pages grow, you don't want to repeat the same header, navigation bar, and footer in
every single template file. A **partial** (or **include**) is a small, reusable template
fragment you insert into other templates.

```html
<!-- views/partials/header.ejs -->
<header>
  <h1>My Website</h1>
  <nav><a href="/">Home</a> | <a href="/products">Products</a></nav>
</header>
```

```html
<!-- views/products.ejs -->
<%- include('partials/header') %>

<h1>Our Products</h1>
<!-- ... rest of the page ... -->

<%- include('partials/footer') %>
```

!!! note
    `include()` returns raw HTML, so we use `<%- %>` (the **unescaped** output tag)
    instead of `<%= %>` here — otherwise the header's own HTML tags would show up as
    literal text like `&lt;header&gt;` instead of being rendered.

A **layout** takes this a step further: a single "shell" template (with the `<html>`,
`<head>`, header, and footer already in place) that wraps around the unique content of
each page, so you define the outer structure once. EJS doesn't build in layout support
the way some engines do, but you can achieve the same effect with includes, or by adding
the `express-ejs-layouts` package for a more built-in feel:

```javascript
const expressLayouts = require("express-ejs-layouts");
app.use(expressLayouts);
app.set("layout", "layout"); // uses views/layout.ejs as the shared shell
```

```html
<!-- views/layout.ejs -->
<!DOCTYPE html>
<html>
<head><title>My Site</title></head>
<body>
  <%- include('partials/header') %>
  <%- body %>  <!-- each page's unique content is injected here -->
  <%- include('partials/footer') %>
</body>
</html>
```

## Output Escaping and XSS Prevention

**Cross-Site Scripting (XSS)** is an attack where an attacker manages to get their own
JavaScript to run inside your page, usually by submitting malicious text (like a comment
or username) that later gets inserted directly into HTML without being cleaned up. If a
user submits a comment containing `<script>stealCookies()</script>` and your template
inserts it into the page unescaped, that script actually runs in every visitor's browser.

This is exactly why `<%= %>` **escapes** its output by default — it converts special
characters (`<`, `>`, `&`, `"`) into their safe HTML entity equivalents (`&lt;`, `&gt;`,
etc.) so the browser displays them as plain text instead of running them as HTML/script.

```html
<!-- If comment.text is: <script>alert('hacked')</script> -->
<p><%= comment.text %></p>
<!-- Renders safely as visible text: <script>alert('hacked')</script> -->

<p><%- comment.text %></p>
<!-- DANGEROUS: actually executes the script tag in the browser -->
```

!!! danger
    Only use the unescaped `<%- %>` tag for content you trust completely — your own
    partials, or HTML you've deliberately sanitized. **Never** use `<%- %>` on
    user-submitted data. This is one of the most important habits to build early:
    default to escaped output (`<%= %>`) and treat unescaped output as an exception that
    needs a specific reason.

## Form Redisplay

When a user submits a form with an invalid value (say, a missing email), it's much better
to show the form again *with what they already typed* than to make them start over from a
blank form. This pattern is called **form redisplay**.

```javascript
app.post("/signup", (req, res) => {
  const { username, email } = req.body;

  if (!email) {
    return res.render("signup", {
      error: "Email is required.",
      username, // send back what they already typed
      email,
    });
  }

  // ... otherwise, save the user and redirect ...
});
```

```html
<!-- views/signup.ejs -->
<% if (typeof error !== 'undefined') { %>
  <p class="error"><%= error %></p>
<% } %>

<form method="POST" action="/signup">
  <input type="text" name="username" value="<%= typeof username !== 'undefined' ? username : '' %>">
  <input type="email" name="email" value="<%= typeof email !== 'undefined' ? email : '' %>">
  <button type="submit">Sign Up</button>
</form>
```

## Flash Messages

A **flash message** is a short, one-time message (like "Login successful" or "Item
deleted") shown to the user immediately after an action, typically right after a
redirect — and then automatically discarded so it doesn't show up again if the user
refreshes the page. Flash messages rely on **sessions** (which you covered in an earlier
lecture) to temporarily hold the message across the redirect.

```bash
npm install connect-flash express-session
```

```javascript
const session = require("express-session");
const flash = require("connect-flash");

app.use(session({ secret: "some-secret-key", resave: false, saveUninitialized: false }));
app.use(flash());

// Make flash messages available to every template automatically
app.use((req, res, next) => {
  res.locals.successMessage = req.flash("success");
  res.locals.errorMessage = req.flash("error");
  next();
});
```

```javascript
app.post("/items/:id/delete", (req, res) => {
  // ... delete the item ...
  req.flash("success", "Item deleted successfully.");
  res.redirect("/items");
});
```

```html
<!-- views/items.ejs -->
<% if (successMessage.length > 0) { %>
  <p class="flash-success"><%= successMessage[0] %></p>
<% } %>

<% if (errorMessage.length > 0) { %>
  <p class="flash-error"><%= errorMessage[0] %></p>
<% } %>
```

The message is stored in the session when `req.flash()` is called, read (and
automatically removed) the very next time a page is rendered, and gone after that — so
refreshing the `/items` page a second time will not show the message again.

## Session-Based Authentication

Every piece needed to log a real user in is already on the page: EJS forms, form
redisplay for a rejected submission, and flash messages for a one-time error after a
redirect. This section puts them together, building on the `express-session` setup from
Lecture 20 and the `signup.ejs` example above, to register and log in real users.

### `register.ejs` — The Signup Form

This extends the earlier `signup.ejs` with a real password field:

```html
<!-- views/register.ejs -->
<form action="/register" method="POST">
  <% if (errorMessage && errorMessage.length) { %>
    <p class="error"><%= errorMessage %></p>
  <% } %>

  <label>Name</label>
  <input name="name" value="<%= typeof name !== 'undefined' ? name : '' %>">

  <label>Email</label>
  <input name="email" type="email" value="<%= typeof email !== 'undefined' ? email : '' %>">

  <label>Password</label>
  <input name="password" type="password">

  <button type="submit">Create Account</button>
</form>
```

`errorMessage` comes straight from the `connect-flash` setup above. Just like the
original `signup.ejs`, `name` and `email` are redisplayed if the submission fails — but
the password field is always left blank. There's no safe way to "redisplay" a password,
and doing so would mean holding onto the plain-text value longer than necessary.

### Handling Registration

```javascript
const bcrypt = require("bcrypt");
const User = require("./models/user");

app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashed });

  req.flash("success", "Account created — please log in.");
  res.redirect("/login");
});
```

Only the **bcrypt hash** of the password ever reaches the database — never the plain
text the user typed. Lecture 25 covers exactly why bcrypt, and how it works, in depth;
for now, treat `bcrypt.hash(password, 10)` as the standard way to turn a password into
something safe to store.

### `login.ejs` — The Login Form

```html
<!-- views/login.ejs -->
<form action="/login" method="POST">
  <% if (errorMessage && errorMessage.length) { %>
    <p class="error"><%= errorMessage %></p>
  <% } %>

  <label>Email</label>
  <input name="email" type="email">

  <label>Password</label>
  <input name="password" type="password">

  <button type="submit">Log In</button>
</form>
```

Unlike `register.ejs`, the email is **never** redisplayed here. Echoing a failed login
attempt's email back to the page is a small information leak — it's best to just show a
generic error and let the user retype everything.

### Handling Login

```javascript
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  const valid = user && await bcrypt.compare(password, user.password);
  if (!valid) {
    req.flash("error", "Invalid email or password.");
    return res.redirect("/login");
  }

  req.session.userId = user._id;
  req.session.role = user.role;
  res.redirect("/dashboard");
});
```

This is the exact same `req.session` object Lecture 20 introduced — `userId` is the one
piece of it every protected route below will check for. Notice the error message is
identical whether the email doesn't exist or the password is wrong; telling an attacker
*which* one failed would confirm that an account with that email exists at all.

### Authentication: `requireAuth`

**Authentication** asks one question: *is anyone logged in at all?* Repeating
`if (!req.session.userId) { ... }` at the top of every protected route works, but it's
easy to forget on a new route. Pulling it into middleware answers the question once:

```javascript
function requireAuth(req, res, next) {
  if (!req.session.userId) {
    req.flash("error", "Please log in first.");
    return res.redirect("/login");
  }
  next();
}

app.get("/dashboard", requireAuth, (req, res) => {
  res.render("dashboard", { userId: req.session.userId });
});
```

Any route that needs a logged-in user — and only that — just adds `requireAuth` as a
second argument before its handler.

### Authorization: `requireRole`

**Authorization** asks a second, different question: *is this specific logged-in user
allowed to do this specific thing?* Being logged in is not the same as being allowed to
do everything — an ordinary user and an admin are both authenticated, but only one
should reach an admin-only route:

```javascript
function requireRole(role) {
  return (req, res, next) => {
    if (req.session.role !== role) {
      return res.status(403).send("Forbidden");
    }
    next();
  };
}

app.get(
  "/admin/users",
  requireAuth,
  requireRole("admin"),
  (req, res) => res.render("admin-users")
);
```

The two middleware run **in order**: `requireAuth` first (not logged in → redirect to
`/login`), then `requireRole` (logged in, but wrong role → `403 Forbidden`). This is the
same pair of checks — and the same two outcomes, `401`-style redirect versus `403` — that
a later lecture on application security maps explicitly to **authentication vs.
authorization**.

## Try It Yourself

1. Build a small Express + EJS app with a `/students` route that renders a list of at
   least four student objects (`name`, `grade`) passed from the route handler. Use a
   loop to display them in a table, and a conditional to show "No students found" if the
   array is empty.
2. Add a `/comment` form (`GET` to show the form, `POST` to submit it) that requires a
   non-empty `message` field. On an invalid submission, redisplay the form with an error
   message and the text the user already typed. Deliberately type
   `<script>alert(1)</script>` into the field and confirm (using `<%= %>`) that it is
   displayed as harmless text rather than executed.
3. For a complete, polished version of exactly this kind of app — with a shared layout,
   a real add/toggle/delete form, and the Post/Redirect/Get pattern explained in full —
   see the [EJS Views and express-ejs-layouts](../tutorials/express/ejs-views-and-layouts.md)
   tutorial.
4. Add a `logout` route (`req.session.destroy(...)`, then redirect to `/login`) and a
   `requireGuest` middleware — the mirror image of `requireAuth` — that redirects an
   *already* logged-in user away from `/login` and `/register` instead of showing them
   the form again.

## Key Takeaways

- **SSR** builds complete HTML on the server before sending it; **client-side
  rendering** sends a near-empty page and builds content with JavaScript in the browser.
- A **template engine** (EJS, Pug, Handlebars, Django templates, etc.) fills HTML
  templates ("views") with real data at request time via `res.render()`.
- EJS uses `<%= %>` for **escaped** interpolation, `<% %>` for control flow (loops,
  conditionals), and `<%- %>` for **unescaped** raw HTML output.
- **Partials/includes** avoid repeating shared markup (headers, footers); **layouts**
  wrap a shared page shell around each view's unique content.
- Escaping output by default is your main defense against **XSS** — never render
  untrusted, user-submitted data with the unescaped tag.
- **Form redisplay** shows a submitted form again with the user's existing input and an
  error message instead of forcing them to start over.
- **Flash messages** use the session to show a one-time message immediately after a
  redirect, then discard it automatically.
- Session-based **registration and login** store only a `bcrypt` hash of the password,
  never the plain text, and set `req.session.userId` (and a `role`) once credentials
  check out.
- **Authentication** (`requireAuth`: is anyone logged in?) and **authorization**
  (`requireRole`: is this user allowed to do this?) are two separate middleware checks,
  run in that order.
