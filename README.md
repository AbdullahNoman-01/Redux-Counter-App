<div align="center">
  <img src="./testing/src/assets/banner.svg" alt="Redux Counter App Banner" width="100%" />

  <br />
  <br />

  <h1>Redux Counter App</h1>

  <p>
    A clean, lightweight counter application built to practice global state management with
    <strong>React</strong>, <strong>Redux Toolkit</strong>, <strong>React Redux</strong>, and <strong>Tailwind CSS v4</strong>.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
    <img src="https://img.shields.io/badge/Redux%20Toolkit-2.17-764ABC?style=for-the-badge&logo=redux&logoColor=white" alt="Redux Toolkit" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Vite-8.4-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  </p>
</div>

---

## Features

- **Increment (`+`)** — Increases the counter value by `1`.
- **Decrement (`-`)** — Decreases the counter value by `1`.
- **Reset** — Resets the counter value back to `0`.
- **Global State Management** — Powered by Redux Toolkit (`createSlice` & `configureStore`).
- **Modern Responsive UI** — Styled with Tailwind CSS v4 utility classes.
- **Fast Dev Workflow** — Built with Vite and checked with ESLint.

---

## Tech Stack

| Technology | Version | Purpose |
| --- | --- | --- |
| [React](https://react.dev/) | `^19.3.1` | UI component library |
| [Redux Toolkit](https://redux-toolkit.js.org/) | `^2.17.0` | Store setup and slice reducers |
| [React Redux](https://react-redux.js.org/) | `^9.3.2` | `Provider`, `useSelector`, and `useDispatch` hooks |
| [Tailwind CSS](https://tailwindcss.com/) | `^4.3.5` | Utility-first CSS styling via `@tailwindcss/vite` |
| [Vite](https://vite.dev/) | `^8.4.5` | Development server and production bundler |
| [ESLint](https://eslint.org/) | `^10.17.0` | Code linting and quality checks |

---

## Project Structure

```text
testing/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── app/
│   │   └── store.js              # Redux store configuration
│   ├── assets/
│   │   ├── banner.svg            # README banner image
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── features/
│   │   └── counter/
│   │       └── counterSlice.js   # Counter initial state & reducer actions
│   ├── App.jsx                   # Main counter UI component
│   ├── index.css                 # Tailwind CSS import
│   └── main.jsx                  # Entry point wrapped with Redux Provider
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## How Redux Works Here

```text
Button Click (App.jsx)
        │
        ▼
dispatch(increment() / decrement() / reset())
        │
        ▼
counterSlice.js updates state.counter.value
        │
        ▼
store.js holds the updated state
        │
        ▼
useSelector((state) => state.counter.value) re-renders the UI
```

### Core Files

- **`src/features/counter/counterSlice.js`** — Defines `initialState: { value: 0 }` and three reducer actions: `increment`, `decrement`, and `reset`.
- **`src/app/store.js`** — Creates the Redux store with `configureStore` and registers `counter: counterReducer`.
- **`src/main.jsx`** — Wraps `<App />` with `<Provider store={store}>` so every component can access the store.
- **`src/App.jsx`** — Reads the count using `useSelector` and triggers actions using `useDispatch`.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- `npm`

### Installation & Run

1. Open the project folder:
   ```bash
   cd testing
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the local URL shown in your terminal (usually `http://localhost:5173`).

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with HMR |
| `npm run build` | Builds the app for production into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across all `.js` and `.jsx` files |

---

## License

This project is created for learning and practice purposes.
