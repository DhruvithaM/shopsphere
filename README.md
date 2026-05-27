# ShopSphere

A modern React + TypeScript shopping cart web application with login, product
catalog, wishlist, cart drawer, multi-step checkout, and order confirmation.

## Tech Stack

- React 18
- TypeScript
- Vite
- Vanilla CSS (one stylesheet per component)

## Folder Structure

```
shopsphere/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx              # entry point
    ├── App.tsx               # top-level state + view router
    ├── index.css             # global resets
    ├── types.ts              # shared TypeScript types
    ├── data/
    │   └── products.ts       # product catalog
    ├── hooks/
    │   └── usePersistentState.ts   # localStorage-backed useState
    ├── components/
    │   ├── Navbar.tsx
    │   ├── ProductCard.tsx
    │   ├── ProductDetail.tsx
    │   ├── Cart.tsx
    │   ├── Wishlist.tsx
    │   ├── Checkout.tsx
    │   ├── OrderSuccess.tsx
    │   ├── Login.tsx
    │   ├── Footer.tsx
    │   └── Toast.tsx
    └── styles/
        ├── app.css
        ├── navbar.css
        ├── product.css
        ├── detail.css
        ├── cart.css
        ├── checkout.css
        ├── login.css
        ├── footer.css
        └── toast.css
```

## How to Run in VS Code

### 1. Prerequisites

Install **Node.js 18 or higher** from <https://nodejs.org>.
Verify the install in a terminal:

```bash
node -v
npm -v
```

### 2. Open the Project

1. Unzip the project folder.
2. Open VS Code.
3. Choose **File → Open Folder…** and select the `shopsphere` folder.

### 3. Install Dependencies

Open the integrated terminal in VS Code (**View → Terminal** or `` Ctrl + ` ``)
and run:

```bash
npm install
```

This downloads React, Vite, and TypeScript into a `node_modules/` folder.

### 4. Start the Development Server

```bash
npm run dev
```

Vite will start and print a local URL, usually:

```
  ➜  Local:   http://localhost:5173/
```

The browser will open automatically. Any change you save in VS Code reloads the
page instantly.

### 5. Sign In

Use the demo credentials on the login screen:

- **Username:** `admin`
- **Password:** `1234`

Or click **Create Account** and enter any name + email + password to register.

### 6. Build for Production (optional)

```bash
npm run build      # outputs an optimized build to dist/
npm run preview    # serves the dist/ build locally to verify it
```

## Recommended VS Code Extensions

- **ES7+ React/Redux/React-Native snippets** (dsznajder.es7-react-js-snippets)
- **Prettier — Code formatter** (esbenp.prettier-vscode)
- **ESLint** (dbaeumer.vscode-eslint)
- **Auto Rename Tag** (formulahendry.auto-rename-tag)

## Features

- Login & sign-up screen with demo credentials
- 12 products across multiple categories (ratings, reviews, discounts, stock)
- Product search and category filter chips
- Product detail modal with full description and features
- Wishlist (heart) and cart with inline quantity controls
- Sliding cart and wishlist drawers
- Multi-step checkout: Address → Payment → Review
- Order success screen with order ID and ETA
- Toast notifications on every action
- Cart, wishlist, and signed-in user persist across page reloads
- Fully responsive — mobile, tablet, desktop

## Demo Credentials

| Field    | Value |
| -------- | ----- |
| Username | admin |
| Password | 1234  |
