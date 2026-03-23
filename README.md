# Crypto Tracker

Professional, real-time crypto monitoring dashboard built with React.

## 📌 Project Overview

`crypto-tracker` is a single-page React app that provides:
- Real-time market data for top cryptocurrencies
- Search and filtering by name/symbol
- Price trend charts
- Responsive card-based list layout
- Built with `Create React App`, `Context API`, and custom hooks

## 🚀 Key Features

- Live data fetching via custom API client (`/src/api/crypto.jsx`)
- Responsive UI components:
  - `Navbar`
  - `SearchBar`
  - `CryptoList`
  - `CryptoCard`
  - `Chart`
  - `Modal`
- Global state management in `CryptoContext` (loading, favorites, selected coin)
- Reusable data hooks in `src/hook/useCrypto.jsx`
- CSS modules for component-driven styles

## 🧩 Architecture

- `src/index.js`: app entry point
- `src/App.js`: root component + layout structure
- `src/pages/Home.jsx`: main dashboard page
- `src/components/*`: UI building blocks
- `src/context/CryptoContext.jsx`: provider + context state
- `src/api/crypto.jsx`: network layer (API calls)

## ⚙️ Getting Started

### Prerequisites

- Node.js (16+ recommended)
- npm (or `yarn`)

### Install Dependencies

```bash
cd "c:\\Users\\wali\\Desktop\\Important Folders\\Projects\\crypto-tracker"
npm install
```

### Run in Development

```bash
npm start
```

Open http://localhost:3000 to view the app.

### Build for Production

```bash
npm run build
```

Outputs optimized files to `build/`.

### Test

No tests are currently configured, but you can scaffold with:

```bash
npm test
```

## 🛠️ Customization

- Adjust API endpoint and request options in `src/api/crypto.jsx`
- Expand context state in `src/context/CryptoContext.jsx` for favorites / UI preferences
- Add new dashboards or quote sources in `src/pages/Home.jsx`

## 📁 Folder Structure

```
public/
  index.html
  manifest.json
  robots.txt
src/
  api/
    crypto.jsx
  components/
    Chart.jsx
    CryptoCard.jsx
    CryptoList.jsx
    Loader.jsx
    Modal.jsx
    Navbar.jsx
    SearchBar.jsx
  context/
    CryptoContext.jsx
  hook/
    useCrypto.jsx
  pages/
    Home.jsx
  App.js
  index.js
  index.css
```

## 🧪 Recommended Enhancements

- Add unit tests with Jest and React Testing Library
- Add TypeScript for stronger typing
- Implement pagination and / or infinite scroll
- Add user preferences/favorites to localStorage
- Add GraphQL or WebSocket live updates

## 📬 Contact

For questions or contributions, please open an issue or pull request.

