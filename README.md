# Supermarket POS Mobile

A cross-platform **point-of-sale** app for a supermarket checkout counter, built with
[Expo](https://expo.dev/) and React Native. It runs on iOS, Android, and the web from a
single TypeScript codebase.

## Features

- **Product catalog** – 30 grocery items across 8 departments (Produce, Bakery, Dairy,
  Meat, Beverages, Pantry, Frozen, Household).
- **Search & filter** – find products by name/SKU or filter by category.
- **Live cart** – add items, adjust quantities, remove lines, and clear the sale.
- **Automatic totals** – running subtotal, 8% tax, and grand total.
- **Cash checkout** – enter amount tendered (with quick-cash buttons) and see change due.
- **Receipt** – printable-style receipt with line items, totals, and a transaction ID.
- **Responsive layout** – side-by-side catalog/cart on tablets and desktop, stacked on phones.

## Tech stack

| Area        | Choice                              |
| ----------- | ----------------------------------- |
| Framework   | Expo SDK 57 / React Native 0.86     |
| Language    | TypeScript (strict)                 |
| UI          | React Native primitives + `StyleSheet` |
| Web target  | `react-native-web`                  |

## Getting started

```bash
npm install          # install dependencies
npm run web          # start the Expo dev server for the web (http://localhost:8081)
```

Other targets:

```bash
npm run android      # open on an Android device/emulator
npm run ios          # open on an iOS simulator (macOS only)
npm start            # start the Expo dev server (choose a platform)
```

Type-check the project:

```bash
npm run typecheck    # tsc --noEmit
```

## Project structure

```
App.tsx                     # screen orchestration + responsive layout
index.ts                    # Expo entry point
src/
  components/               # Header, SearchBar, CategoryFilter, ProductGrid,
                           # ProductCard, CartPanel, CheckoutModal, ReceiptModal
  data/products.ts          # product catalog + categories
  hooks/useCart.ts          # cart state, totals, and tax calculation
  utils/format.ts           # currency/date formatting + transaction IDs
  types.ts                  # shared domain types
  theme.ts                  # colors, spacing, tax rate
```

## Cloud Agent environment

`.cursor/environment.json` installs dependencies with `npm ci` and runs the Expo web dev
server (`expo-web` terminal) on port `8081`.
