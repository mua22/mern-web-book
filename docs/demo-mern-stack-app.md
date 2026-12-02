---
title: Demo MERN Stack App
description: "A complete, runnable MERN-stack e-commerce app — Express + EJS storefront, JWT REST API and a React admin panel — to download, run and read alongside the course."
tags:
  - MERN
  - Express
  - React
  - MongoDB
---

# Demo MERN Stack App

Most of this book teaches one idea at a time. This page is the opposite: **one complete
application** where those ideas work together. It is a small online shop that you can
download, run on your own computer, click through, and then read file by file.

<div class="grid cards" markdown>

- :material-download: **Download the code**

    [**github.com/mua22/mern-fullstack-ecommerce-boilerplate**](https://github.com/mua22/mern-fullstack-ecommerce-boilerplate)

    [⬇ Download as ZIP](https://github.com/mua22/mern-fullstack-ecommerce-boilerplate/archive/refs/heads/main.zip)
    · `git clone https://github.com/mua22/mern-fullstack-ecommerce-boilerplate.git`

- :material-web: **See it running**

    [shop.usmanlive.com](https://shop.usmanlive.com) — the same code, deployed on a real server.

    The admin areas are not open to visitors; the screenshots below show them.

</div>

![The storefront home page: a purple hero section with the headline "Find something you'll love", four coloured category tiles, and a grid of featured toy and dress products with Featured badges](assets/img/demo-mern-app/01-home.png)

## What is it?

A **MERN-stack e-commerce boilerplate**: a starting point you can study, run, break and extend.

| Letter | Piece | Where it shows up in the app |
|---|---|---|
| **M** | MongoDB (with Mongoose) | Users, categories, products and orders |
| **E** | Express | The server, the storefront pages, the admin panel and the REST API |
| **R** | React | An admin panel built with Vite and Material UI |
| **N** | Node.js | Runs the server |

It deliberately shows **two ways** of building the same thing, so you can compare them:

| | Server-rendered admin | React admin |
|---|---|---|
| URL | `/admin` | `/react-admin` |
| Built with | EJS templates and HTML forms | React components calling a REST API |
| Login keeps you signed in with | A session cookie | A JWT token |

### What you can do in it

- **Browse the shop** — home page, product listing with pagination, category pages and product details
- **Use the cart and checkout** — a cookie-based cart that turns into an order
- **Log in** — as a customer or as an admin
- **Manage the shop as an admin** — products (with image upload and a **Featured** checkbox), categories, orders and your own password, either in the EJS admin or in the React admin
- **Call the REST API** — with Postman or `curl`

!!! info "Featured products"
    Tick **Featured** on a product (in either admin) and it appears in the *Featured Products*
    section of the home page. The category tiles and the **Categories** menu come straight
    from the database too, so adding a category in the admin adds a link to the menu.

## Screenshots

**Dynamic menu.** The *Categories* drop-down is built from the categories stored in MongoDB.

![The category page "Girls Dresses" with the Categories drop-down menu open, listing Boys Outfits, Building and Learning Toys, Girls Dresses and Soft Toys and Plush](assets/img/demo-mern-app/02-category-menu.png)

**Logged in as an admin.** The home page shows links to both admin panels.

![The home page after logging in as the admin: the navigation bar shows Admin Panel and React Admin links, and a dark banner offers buttons for the Server-rendered Admin (EJS) and the React Admin (SPA plus API)](assets/img/demo-mern-app/03-home-admin-links.png)

**Two admin panels, one database.**

| Server-rendered admin (EJS) | React admin (single-page app) |
|---|---|
| ![The EJS admin dashboard with a dark sidebar and four summary cards for products, categories, users and orders](assets/img/demo-mern-app/04-ejs-admin-dashboard.png) | ![The React admin dashboard with a blue top bar, a side menu and three summary cards: 28 products, 4 categories and 0 orders](assets/img/demo-mern-app/07-react-dashboard.png) |
| ![The EJS admin product table with thumbnails, prices and categories, and a Featured badge next to featured products](assets/img/demo-mern-app/05-ejs-admin-products.png) | ![The React admin product table with thumbnails, categories, prices, orange Featured chips and edit and delete buttons](assets/img/demo-mern-app/08-react-products.png) |

**React admin details.**

| Login | Edit a product | Change password |
|---|---|---|
| ![The React admin login form with email and password fields and a Sign In button](assets/img/demo-mern-app/06-react-login.png) | ![The Edit Product dialog with name, description, price, category, a Featured switch that is turned on, and an Upload Image button](assets/img/demo-mern-app/09-react-edit-product.png) | ![The Change Password page with Current Password, New Password and Confirm New Password fields](assets/img/demo-mern-app/10-react-change-password.png) |

## How the pieces fit together

```mermaid
flowchart LR
    B["Browser"] -->|"HTML pages (EJS)<br/>/, /shop, /admin"| E["Express server<br/>port 5000"]
    B -->|"React app files<br/>/react-admin"| E
    B -->|"fetch() with JWT<br/>/api/..."| E
    E -->|"Mongoose"| M[("MongoDB")]
```

Everything runs from **one Express server on one port**. The React app is built into static
files, and Express serves them under `/react-admin`; from there the React code calls the same
server's `/api` routes. You will see this in three places:

- `web-app/server.js` — serves `react-app/dist` at `/react-admin`
- `web-app/react-app/vite.config.js` and `src/App.jsx` — tell React it lives under `/react-admin`
- `web-app/react-app/src/services/api.js` — calls `/api/...` and adds the JWT to every request

## Run it on your computer

### What you need

- **Node.js** 20.19 or newer ([nodejs.org](https://nodejs.org) — the LTS version is fine)
- **MongoDB** running on your computer ([Community Server](https://www.mongodb.com/try/download/community))
  or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- **Git** (optional — you can download the ZIP instead)

### Step by step

**1. Get the code**

```bash
git clone https://github.com/mua22/mern-fullstack-ecommerce-boilerplate.git
cd mern-fullstack-ecommerce-boilerplate/web-app
```

**2. Install the server's packages**

```bash
npm install
```

**3. Put sample data in the database**

```bash
node seed.js
```

This creates 4 categories, 28 products (8 of them featured), and two accounts.

!!! warning "The seeder deletes data"
    `seed.js` **removes every user, category, product and order** before adding the sample data.
    It refuses to run against a database that is not on your own computer, so you cannot
    wipe a remote database by accident.

**4. Start the server**

```bash
npm run dev
```

Open [http://localhost:5000](http://localhost:5000) — you should see the shop.

**5. Build the React admin** (one time, and again after you change React code)

Open a second terminal:

```bash
cd mern-fullstack-ecommerce-boilerplate/web-app/react-app
npm install
npm run build
```

Now [http://localhost:5000/react-admin](http://localhost:5000/react-admin) works.

### Log in

| Role | Email | Password |
|---|---|---|
| Admin | `admin@example.com` | `password123` |
| Customer | `user@example.com` | `password123` |

Log in as the admin on [http://localhost:5000/auth/login](http://localhost:5000/auth/login). The
navigation bar then shows **Admin Panel** (EJS) and **React Admin**. The React admin has its own
login page (same account) because it uses a token instead of a session.

!!! tip "Using a different database or port"
    Do not edit the code — set environment variables:

    ```bash
    NODE_SHOP_MONGO_URI="mongodb://127.0.0.1:27017/my-shop" NODE_SHOP_PORT=4000 npm run dev
    ```

    The same pattern works for `NODE_SHOP_JWT_SECRET` and `NODE_SHOP_SESSION_SECRET`.
    On Windows PowerShell use `$env:NODE_SHOP_PORT = 4000` before `npm run dev`.

### Editing React code with live reload (optional)

```bash
cd web-app/react-app
npm run dev
```

Open [http://localhost:5173/react-admin/](http://localhost:5173/react-admin/). Vite forwards `/api`
calls to the Express server on port 5000, so keep that running as well.

## Try the REST API

Log in to get a token, then use it:

```bash
curl -X POST http://localhost:5000/api/auth \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password123"}'

# copy the token from the answer, then:
curl http://localhost:5000/api/products?featured=true
curl http://localhost:5000/api/orders -H "x-auth-token: PASTE_TOKEN_HERE"
```

The repository includes a `postman_collection.json` you can import into Postman, and the full
endpoint list is in the project's
[README](https://github.com/mua22/mern-fullstack-ecommerce-boilerplate/blob/main/web-app/README.md#rest-api).

## Where to look first

A suggested reading order, matched to the topics in this book:

| Topic | File to open | What to notice |
|---|---|---|
| Express server & middleware | `web-app/server.js` | The order of `app.use(...)` lines matters |
| Routing | `web-app/routes/shop/index.js` | Query strings, route parameters, pagination |
| EJS templates & layouts | `web-app/views/layout.ejs`, `views/index.ejs`, `views/partials/product-card.ejs` | One layout, reusable partials |
| Mongoose models | `web-app/models/Product.js` | Schema, defaults (`featured`), the slug hook |
| Relationships | `web-app/routes/index.js` | `populate('category')` |
| Sessions & flash messages | `web-app/middlewares/global.js` | How `req.flash` is built without a library |
| JWT & REST API | `web-app/routes/api/`, `middlewares/apiAuth.js` | Token check and the admin role |
| File uploads | `web-app/routes/admin/products.js` | `multer` configuration |
| React app | `web-app/react-app/src/App.jsx`, `pages/ProductList.jsx` | Routes, state, `axios` calls |
| Configuration | `web-app/config/` | Defaults in a file, secrets in environment variables |

!!! example "Try this"
    1. Add a `rating` number to `models/Product.js` and show it on the product card.
    2. Add a field for it in the EJS admin product form and in the React product dialog.
    3. Re-run `node seed.js` and watch it appear.

## Troubleshooting

| Symptom | Likely cause and fix |
|---|---|
| `MongoDB connection error` in the terminal | MongoDB is not running, or `NODE_SHOP_MONGO_URI` is wrong |
| `/react-admin` says "React admin not built yet" | Run `npm run build` inside `web-app/react-app` |
| The React admin shows a blank page after a code change | Run `npm run build` again, then refresh |
| `Port 5000 is already in use` | Stop the other program, or start with `NODE_SHOP_PORT=4000` |
| "Refusing to seed: mongoURI is not a local database" | The seeder protects remote databases — use a local one |
| Product images are missing | Run `node seed.js` again; sample images live in `web-app/public/images/seed` |

## Related chapters

- [Express tutorials](tutorials/express/index.md) — servers, routing, EJS and REST APIs step by step
- [React tutorials](tutorials/react/index.md) — components, hooks and talking to an API
- [Demos](demos.md) — small standalone examples for individual topics
