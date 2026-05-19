# Shopping List App

A simple shopping list application built with React 19, TypeScript, and Supabase.

## Features

- **Add products** — Type a product name and press Enter or click the button
- **Autocomplete** — Suggestions appear as you type based on common products
- **Mark as purchased** — Click a product to toggle its purchased status
- **Delete products** — Remove individual items from the list
- **Clear purchased** — Remove all purchased items at once
- **Offline support** — Works locally when no internet connection is available
- **Real-time sync** — Data syncs across devices when online (requires Supabase)

## Tech Stack

- **Frontend**: React 19, TypeScript 6, Vite 8
- **Backend**: Supabase (PostgreSQL)
- **Styling**: CSS (vanilla)

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm (or npm/yarn)

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
pnpm run build
```

### Lint

```bash
pnpm run lint
```

## Supabase Setup (Optional)

For cloud sync, create a Supabase project and add environment variables:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

Without these variables, the app runs in offline/local mode.

## Project Structure

```
src/
├── components/     # UI components
├── hooks/         # React hooks (useProducts, useAutocomplete)
├── lib/           # Supabase client
├── types/         # TypeScript types
├── data/          # Static data (product suggestions)
└── utils/         # Utility functions
```