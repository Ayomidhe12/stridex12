# STRIDEX — Premium Sneaker & Sportswear Store

> A production-ready, ultra-modern eCommerce frontend for premium sneakers and sportswear.
> Built with clean, separated HTML, CSS, and JavaScript — ready for GitHub Pages, Vercel, or Netlify.

---

## ✨ Features

| Feature | Status |
|---|---|
| Cinematic Hero Section | ✅ |
| Animated Product Cards | ✅ |
| Shopping Cart (localStorage) | ✅ |
| Wishlist System | ✅ |
| Quick View Modal | ✅ |
| Size Selector | ✅ |
| Flash Sale Countdown | ✅ |
| Product Filters | ✅ |
| Live Search | ✅ |
| Scroll Animations | ✅ |
| Mobile Hamburger Menu | ✅ |
| Toast Notifications | ✅ |
| Animated Ticker | ✅ |
| Newsletter Signup | ✅ |
| Fully Responsive | ✅ |
| Keyboard Accessible | ✅ |
| SEO Meta Tags | ✅ |

---

## 📁 Project Structure

```
STRIDEX/
├── index.html          ← Main HTML (full page structure)
├── css/
│   └── styles.css      ← All styles (variables, layout, components)
├── js/
│   └── main.js         ← All JavaScript (cart, modals, animations)
├── pages/              ← (Add additional pages here)
│   ├── products.html
│   ├── cart.html
│   └── checkout.html
└── README.md
```

---

## 🚀 Deployment

### Option 1: GitHub Pages (Static — Free)

1. Push the project to a GitHub repository
2. Go to `Settings → Pages`
3. Set source to **`main` branch / root folder**
4. Your site is live at `https://yourusername.github.io/STRIDEX/`

### Option 2: Netlify (Recommended)

1. Go to [netlify.com](https://netlify.com) and sign in
2. Click **"Add new site" → "Import an existing project"**
3. Connect your GitHub repo
4. Build command: *(leave blank — static site)*
5. Publish directory: `/` (root)
6. Click **Deploy Site**

### Option 3: Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"** → Import your GitHub repo
3. Framework preset: **Other**
4. Root directory: `/`
5. Click **Deploy**

### Option 4: Local Development

Simply open `index.html` in your browser. No build step required.

```bash
# Or use a simple local server:
npx serve .
# Then visit http://localhost:3000
```

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Markup | Semantic HTML5 |
| Styling | CSS3 + CSS Custom Properties |
| Interactivity | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts (Bebas Neue + Barlow) |
| Images | Unsplash CDN |
| Storage | localStorage (cart + wishlist) |

---

## 🔌 Backend Integration (Next Steps)

To upgrade this to a full-stack app:

### 1. Add Next.js Frontend
```bash
npx create-next-app@latest stridex-app --typescript --tailwind
```

### 2. Connect Supabase Database
```bash
npm install @supabase/supabase-js
```
Create a `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 3. Add Stripe Payments
```bash
npm install stripe @stripe/stripe-js
```
```
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

### 4. Add Paystack (Africa)
```bash
npm install react-paystack
```
```
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_live_...
```

### 5. Authentication (Clerk)
```bash
npm install @clerk/nextjs
```
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...
```

---

## 🎨 Design Tokens

| Token | Value |
|---|---|
| Background | `#080808` |
| Card Background | `#121212` |
| Accent | `#e8ff00` (electric yellow) |
| Text Primary | `#f5f5f5` |
| Text Secondary | `#888888` |
| Border | `rgba(255,255,255,0.08)` |
| Font Display | Bebas Neue |
| Font Body | Barlow / Barlow Condensed |

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| `< 480px` | Single/double column, compact |
| `< 768px` | 2-column products, stacked sections |
| `< 1024px` | Hamburger nav, simplified hero |
| `< 1280px` | 3-column products, 3-column categories |
| `≥ 1280px` | Full 4-column products, 6-column categories |

---

## 🛍️ Products Included

| # | Product | Brand | Price |
|---|---|---|---|
| 1 | Ultraboost 5 | Adidas | $189.95 |
| 2 | Air Max DN | Nike | $165.00 |
| 3 | 990v6 | New Balance | $199.95 |
| 4 | Air Jordan 1 Retro High OG | Jordan | $180.00 |
| 5 | Pegasus 41 | Nike | $130.00 |
| 6 | Deviate Nitro 3 | Puma | $149.95 |
| 7 | Adizero Boston 12 | Adidas | $139.95 |
| 8 | Dunk Low Retro | Nike | $110.00 |

---

## 📄 License

MIT License — Free to use for personal and commercial projects.

---

## 🙌 Credits

- Images: [Unsplash](https://unsplash.com)
- Icons: Custom inline SVG
- Fonts: Google Fonts

---

*Built with ❤️ by STRIDEX Development Team*
