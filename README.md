# SynthesisAI — by PluralPress

> *Plural journalism for a polarized world.*

SynthesisAI cross-references real-time news from outlets across the full political spectrum — left, right, and center — and returns an honest, unbiased synthesis. The plural journalism that major outlets can't — or won't — do.

## Stack

- **React 18** + **Vite 5**
- **Anthropic API** (`claude-sonnet-4`) with `web_search` tool for live news retrieval
- Zero external UI dependencies — all styling is custom CSS-in-JS

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open http://localhost:5173
```

## Project Structure

```
pluralpress/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── PluralPress.jsx   ← Main app component
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

## API Note

The app calls the Anthropic API directly from the browser. For production, proxy the API call through a backend to keep your API key secret.

Add your key in a `.env` file:
```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

Then update the fetch headers in `PluralPress.jsx`:
```js
headers: {
  "Content-Type": "application/json",
  "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
  "anthropic-version": "2023-06-01",
  "anthropic-dangerous-direct-browser-access": "true",
}
```

## License

MIT
