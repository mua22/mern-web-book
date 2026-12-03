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

    [shop.cuinotes.com](https://shop.cuinotes.com) — the same code, deployed on a real server.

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
- **Use the Android app** — a React Native shop and admin app that talks to the same server (see [The Android app](#the-android-app-react-native))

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

## The Android app (React Native)

The same shop also has a **mobile app** in the `mobile-app/` folder. It is written in
**React Native with Expo, in plain JavaScript (no TypeScript)**, and it talks to the very same
Express server. It has two separate sections:

| Section | Who uses it | Which API it calls |
|---|---|---|
| **Shop** — Home, Shop, Cart, Account | Customers | **New** routes under `/api/shop` |
| **Admin area** — Dashboard, Products, Categories, Orders, Settings | Shop administrators | The **same** routes as the React admin: `/api/auth`, `/api/products`, `/api/categories`, `/api/orders` |

The release build points at [shop.cuinotes.com](https://shop.cuinotes.com). The logo,
splash screen and the four onboarding slides are part of the app (the intro is shown only on
the first launch).

[:fontawesome-brands-android: Download the Android app (APK, about 45 MB)](https://shop.cuinotes.com/downloads/mern-shop.apk){ .md-button .md-button--primary }

Android 7 or newer, 64-bit phones and emulators. Open the file on your phone and, if Android asks,
allow installing apps from your browser or file manager. You can also get the same file from the
shop's home page at [shop.cuinotes.com](https://shop.cuinotes.com), or from the
[`mobile-app` folder on GitHub](https://github.com/mua22/mern-fullstack-ecommerce-boilerplate/tree/main/mobile-app).

**Splash screen and onboarding**

![The app logo splash screen followed by the first onboarding slides](assets/img/demo-mern-app/mobile-01-intro.png)

**Shop section** — home, searchable product list, product details and cart

![Home screen with featured products, shop list with search and category chips, a product detail page and the cart](assets/img/demo-mern-app/mobile-02-shop.png)

![Login, checkout, my orders and account screens](assets/img/demo-mern-app/mobile-03-account.png)

**Admin area** — opened from *Account → Admin area*; only administrator accounts get in

![Admin login, dashboard, product list and the edit-product form with a Featured switch](assets/img/demo-mern-app/mobile-04-admin.png)

![Categories, orders with status chips, and the settings screen](assets/img/demo-mern-app/mobile-05-admin-more.png)

!!! note "Test data"
    The screenshots were taken on an Android emulator against a local copy of the server filled
    with the seeder's sample data, not against the live shop.

### The new API routes

The admin area needed nothing new on the server. The customer side needed a few routes, added in
`web-app/routes/api/shop.js`. They use a small middleware, `middlewares/userAuth.js`, which
checks the JWT like `apiAuth.js` does but lets **any** logged-in user through, not only admins.

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/api/shop/register` | – | Create a customer account (the role is always `user`) |
| POST | `/api/shop/login` | – | Log in, returns `{ token, user }` |
| GET | `/api/shop/me` | user | Who am I? Used to check a saved token |
| GET | `/api/shop/home` | – | Categories and featured products |
| GET | `/api/shop/products` | – | List with `?category=<slug>&search=<text>&page=<n>` |
| GET | `/api/shop/products/:id` | – | One product |
| POST | `/api/shop/orders` | user | Place an order; **prices are read from the database**, never trusted from the phone |
| GET | `/api/shop/orders` | user | The logged-in user's own orders |

You can try the public ones straight away:

```bash
curl https://shop.cuinotes.com/api/shop/home
curl "https://shop.cuinotes.com/api/shop/products?search=dress&page=1"
```

### Run it on your computer

You need Node.js 20.19 or newer and the Express server from the previous section running with
seeded data.

```bash
cd mobile-app
npm install
npx expo start
```

Scan the QR code with the **Expo Go** app on your phone, or press `a` to open an Android
emulator. By default the app talks to the live server; to use your own server, set
`EXPO_PUBLIC_API_URL` first. In the Android emulator the computer itself is called `10.0.2.2`:

```powershell
$env:EXPO_PUBLIC_API_URL = "http://10.0.2.2:5000"
npx expo start
```

### Build the APK

```bash
cd mobile-app
npm install
npx expo prebuild --platform android      # generates the android/ folder from app.json
cd android
./gradlew assembleRelease                 # Windows: gradlew.bat assembleRelease
```

The finished file is `android/app/build/outputs/apk/release/app-release.apk`. It is signed with
the debug key Expo generates, which is fine for a class demo; the Play Store needs your own key.

!!! tip "Windows: path too long"
    If the build stops with `Filename longer than 260 characters`, copy the project to a short
    folder such as `D:\ma` and build there.

### What to read first

| File | What to notice |
|---|---|
| `src/api.js` | Every network call goes through one small `fetch` helper that adds the `x-auth-token` header |
| `src/context/AuthContext.js` | How a JWT is saved with AsyncStorage and checked with `GET /api/shop/me` on start-up |
| `src/navigation/index.js` | One file describes the whole app: two tab bars (shop and admin) inside one stack |
| `src/screens/admin/ProductFormScreen.js` | Uploading a photo with `FormData`, the same multipart request the web admin sends |

Every folder in the repository now has its own `README.md` explaining its files and the
packages they use.

## How the pieces fit together

<figure style="width:100%">
<svg viewBox="0 0 900 400" style="width:100%;max-width:900px;height:auto" role="img" aria-label="Architecture: the browser talks to one Express server on port 5000 through three routes. Server-rendered pages (EJS, session cookie) return HTML and read MongoDB through Mongoose. The static React build at /react-admin only serves files and never touches the database. The REST API at /api receives fetch calls from the React app with a JWT in the x-auth-token header, returns JSON and reads MongoDB through Mongoose." fill="currentColor" font-size="14">
<defs>
<marker id="a1-teal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#0d9488"/></marker>
<marker id="a1-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker>
<marker id="a1-indigo" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#6366f1"/></marker>
</defs>
<rect x="20" y="40" width="210" height="340" rx="14" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>
<text x="125" y="64" text-anchor="middle" font-size="16" font-weight="700">Browser</text>
<rect x="35" y="90" width="180" height="70" rx="8" fill="#0d9488" fill-opacity="0.12" stroke="#0d9488" stroke-width="1.5"/>
<text x="125" y="119" text-anchor="middle" font-size="15" font-weight="700">HTML pages</text>
<text x="125" y="139" text-anchor="middle" font-size="13" fill-opacity="0.8">storefront + EJS admin</text>
<rect x="35" y="195" width="180" height="165" rx="8" fill="#6366f1" fill-opacity="0.12" stroke="#6366f1" stroke-width="1.5"/>
<text x="125" y="225" text-anchor="middle" font-size="15" font-weight="700">React admin</text>
<text x="125" y="246" text-anchor="middle" font-size="13" fill-opacity="0.8">JavaScript running</text>
<text x="125" y="261" text-anchor="middle" font-size="13" fill-opacity="0.8">inside the browser</text>
<text x="125" y="302" text-anchor="middle" font-size="13" fill-opacity="0.8">keeps the login token</text>
<text x="125" y="317" text-anchor="middle" font-size="13" fill-opacity="0.8">in localStorage and</text>
<text x="125" y="332" text-anchor="middle" font-size="13" fill-opacity="0.8">sends it with each call</text>
<rect x="370" y="40" width="320" height="340" rx="14" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>
<text x="530" y="64" text-anchor="middle" font-size="16" font-weight="700">Express server · port 5000</text>
<rect x="390" y="90" width="280" height="70" rx="8" fill="#0d9488" fill-opacity="0.12" stroke="#0d9488" stroke-width="1.5"/>
<text x="530" y="112" text-anchor="middle" font-size="15" font-weight="700">Server-rendered pages</text>
<text x="530" y="130" text-anchor="middle" font-size="14" font-family="ui-monospace, Consolas, monospace">/  /shop  /cart  /admin</text>
<text x="530" y="148" text-anchor="middle" font-size="13" fill-opacity="0.8">EJS views · session cookie</text>
<rect x="390" y="195" width="280" height="70" rx="8" fill="#d97706" fill-opacity="0.12" stroke="#d97706" stroke-width="1.5"/>
<text x="530" y="217" text-anchor="middle" font-size="15" font-weight="700">Static React build</text>
<text x="530" y="235" text-anchor="middle" font-size="14" font-family="ui-monospace, Consolas, monospace">/react-admin</text>
<text x="530" y="253" text-anchor="middle" font-size="13" fill-opacity="0.8">files from react-app/dist</text>
<rect x="390" y="290" width="280" height="70" rx="8" fill="#6366f1" fill-opacity="0.12" stroke="#6366f1" stroke-width="1.5"/>
<text x="530" y="312" text-anchor="middle" font-size="15" font-weight="700">REST API (JSON)</text>
<text x="530" y="330" text-anchor="middle" font-size="14" font-family="ui-monospace, Consolas, monospace">/api/*</text>
<text x="530" y="348" text-anchor="middle" font-size="13" fill-opacity="0.8">JWT checked by apiAuth</text>
<line x1="217" y1="125" x2="388" y2="125" stroke="#0d9488" stroke-width="2" marker-start="url(#a1-teal)" marker-end="url(#a1-teal)"/>
<text x="303" y="116" text-anchor="middle" font-size="13">GET /shop + cookie</text>
<text x="303" y="142" text-anchor="middle" font-size="13" fill-opacity="0.75">HTML comes back</text>
<line x1="217" y1="230" x2="388" y2="230" stroke="#d97706" stroke-width="2" marker-start="url(#a1-amber)" marker-end="url(#a1-amber)"/>
<text x="303" y="221" text-anchor="middle" font-size="13">GET /react-admin</text>
<text x="303" y="247" text-anchor="middle" font-size="13" fill-opacity="0.75">JS + CSS, once</text>
<line x1="217" y1="325" x2="388" y2="325" stroke="#6366f1" stroke-width="2" marker-start="url(#a1-indigo)" marker-end="url(#a1-indigo)"/>
<text x="303" y="316" text-anchor="middle" font-size="13">fetch + x-auth-token</text>
<text x="303" y="342" text-anchor="middle" font-size="13" fill-opacity="0.75">JSON comes back</text>
<line x1="672" y1="125" x2="778" y2="125" stroke="#0d9488" stroke-width="2" marker-start="url(#a1-teal)" marker-end="url(#a1-teal)"/>
<text x="735" y="116" text-anchor="middle" font-size="13">Mongoose</text>
<line x1="672" y1="325" x2="778" y2="325" stroke="#6366f1" stroke-width="2" marker-start="url(#a1-indigo)" marker-end="url(#a1-indigo)"/>
<text x="735" y="316" text-anchor="middle" font-size="13">Mongoose</text>
<text x="735" y="234" text-anchor="middle" font-size="13" font-style="italic" fill-opacity="0.65">no database</text>
<path d="M780,105 V345 A50,14 0 0 0 880,345 V105 A50,14 0 0 0 780,105 Z" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/>
<path d="M780,105 A50,14 0 0 0 880,105" fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/>
<text x="830" y="200" text-anchor="middle" font-size="16" font-weight="700">MongoDB</text>
<text x="830" y="232" text-anchor="middle" font-size="13" fill-opacity="0.8">users</text>
<text x="830" y="249" text-anchor="middle" font-size="13" fill-opacity="0.8">categories</text>
<text x="830" y="266" text-anchor="middle" font-size="13" fill-opacity="0.8">products</text>
<text x="830" y="283" text-anchor="middle" font-size="13" fill-opacity="0.8">orders</text>
</svg>
<figcaption>One Express server answers three kinds of request. Only the page routes and the API reach MongoDB; the React build is just files that the browser runs.</figcaption>
</figure>

Everything runs from **one Express server on one port**. The React app is built into static
files, and Express serves them under `/react-admin`; from there the React code calls the same
server's `/api` routes. You will see this in three places:

- `web-app/server.js` — serves `react-app/dist` at `/react-admin`
- `web-app/react-app/vite.config.js` and `src/App.jsx` — tell React it lives under `/react-admin`
- `web-app/react-app/src/services/api.js` — calls `/api/...` and adds the JWT to every request

### How the React admin logs in

The EJS pages remember you with a **session cookie**. The React admin has no cookie, so it
carries a **JWT** (a signed token) and sends it with every API call:

<figure style="width:100%">
<svg viewBox="0 0 900 650" style="width:100%;max-width:900px;height:auto" role="img" aria-label="Sequence diagram of the React admin login. Step 1, log in once: React posts email and password to /api/auth; Express finds the user in MongoDB, compares the password hash with bcrypt, signs a JWT containing id and role, and returns the token; React saves it in localStorage and decodes the role. Step 2, every later request: React sends GET /api/products with the x-auth-token header; the apiAuth middleware verifies the signature and checks that the role is admin; only then does Express query MongoDB and return JSON." fill="currentColor" font-size="14">
<defs>
<marker id="a2-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker>
<marker id="a2-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker>
</defs>
<line x1="140" y1="62" x2="140" y2="640" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="3 5"/>
<line x1="450" y1="62" x2="450" y2="640" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="3 5"/>
<line x1="760" y1="62" x2="760" y2="640" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="3 5"/>
<rect x="40" y="16" width="200" height="46" rx="8" fill="#6366f1" fill-opacity="0.12" stroke="#6366f1" stroke-width="1.5"/>
<text x="140" y="36" text-anchor="middle" font-size="15" font-weight="700">React admin</text>
<text x="140" y="52" text-anchor="middle" font-size="13" fill-opacity="0.8">in the browser</text>
<rect x="350" y="16" width="200" height="46" rx="8" fill="#0d9488" fill-opacity="0.12" stroke="#0d9488" stroke-width="1.5"/>
<text x="450" y="36" text-anchor="middle" font-size="15" font-weight="700">Express</text>
<text x="450" y="52" text-anchor="middle" font-size="13" fill-opacity="0.8">/api routes</text>
<rect x="660" y="16" width="200" height="46" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/>
<text x="760" y="36" text-anchor="middle" font-size="15" font-weight="700">MongoDB</text>
<text x="760" y="52" text-anchor="middle" font-size="13" fill-opacity="0.8">through Mongoose</text>
<rect x="16" y="76" width="868" height="26" rx="4" fill="currentColor" fill-opacity="0.07"/>
<text x="28" y="93" font-size="14" font-weight="700">1 · Log in (once)</text>
<line x1="142" y1="132" x2="446" y2="132" stroke="currentColor" stroke-width="1.8" marker-end="url(#a2-arrow)"/>
<text x="295" y="123" text-anchor="middle" font-size="13">POST /api/auth  { email, password }</text>
<line x1="454" y1="176" x2="756" y2="176" stroke="currentColor" stroke-width="1.8" marker-end="url(#a2-arrow)"/>
<text x="605" y="167" text-anchor="middle" font-size="13">find the user by email</text>
<line x1="756" y1="212" x2="454" y2="212" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 4" marker-end="url(#a2-arrow)"/>
<text x="605" y="203" text-anchor="middle" font-size="13">user document (with password hash)</text>
<rect x="320" y="232" width="260" height="44" rx="6" fill="#0d9488" fill-opacity="0.12" stroke="#0d9488" stroke-width="1.5"/>
<text x="450" y="250" text-anchor="middle" font-size="13" font-family="ui-monospace, Consolas, monospace">bcrypt.compare(password, hash)</text>
<text x="450" y="266" text-anchor="middle" font-size="13" font-family="ui-monospace, Consolas, monospace">jwt.sign({ id, role }, secret)</text>
<line x1="446" y1="318" x2="142" y2="318" stroke="#d97706" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#a2-amber)"/>
<text x="295" y="309" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">{ token: "eyJhbGci…" }</text>
<rect x="20" y="338" width="240" height="44" rx="6" fill="#6366f1" fill-opacity="0.12" stroke="#6366f1" stroke-width="1.5"/>
<text x="140" y="356" text-anchor="middle" font-size="13">save token in localStorage</text>
<text x="140" y="372" text-anchor="middle" font-size="13">decode payload, read the role</text>
<rect x="16" y="408" width="868" height="26" rx="4" fill="currentColor" fill-opacity="0.07"/>
<text x="28" y="425" font-size="14" font-weight="700">2 · Every later request</text>
<line x1="142" y1="470" x2="446" y2="470" stroke="currentColor" stroke-width="1.8" marker-end="url(#a2-arrow)"/>
<text x="295" y="461" text-anchor="middle" font-size="13">GET /api/products</text>
<text x="295" y="489" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706" font-family="ui-monospace, Consolas, monospace">x-auth-token: &lt;JWT&gt;</text>
<rect x="305" y="508" width="290" height="44" rx="6" fill="#0d9488" fill-opacity="0.12" stroke="#0d9488" stroke-width="1.5"/>
<text x="450" y="526" text-anchor="middle" font-size="13" font-weight="700">apiAuth middleware</text>
<text x="450" y="542" text-anchor="middle" font-size="13">valid signature and role = admin?</text>
<line x1="454" y1="582" x2="756" y2="582" stroke="currentColor" stroke-width="1.8" marker-end="url(#a2-arrow)"/>
<text x="605" y="573" text-anchor="middle" font-size="13">Product.find(…)  only if yes</text>
<line x1="756" y1="606" x2="454" y2="606" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 4" marker-end="url(#a2-arrow)"/>
<text x="605" y="623" text-anchor="middle" font-size="13">documents</text>
<line x1="446" y1="634" x2="142" y2="634" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 4" marker-end="url(#a2-arrow)"/>
<text x="295" y="625" text-anchor="middle" font-size="13">JSON  (or 401 if the check failed)</text>
</svg>
<figcaption>The password is checked once, at login. After that the signed token is the proof: the server trusts a request only when the token's signature is valid and its role is admin.</figcaption>
</figure>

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
| React Native app | `mobile-app/src/navigation/index.js`, `src/api.js` | Two sections in one app, one fetch helper |
| Customer API for mobile | `web-app/routes/api/shop.js` | Prices come from the database, not the client |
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
