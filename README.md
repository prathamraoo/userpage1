# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Backend connection & API usage

This project uses [axios](https://axios-http.com/) to communicate with a backend server. A sample request is performed in `src/pages/Fleet.jsx`:

```js
import axios from "axios";

useEffect(() => {
  axios
    .get("http://localhost:8000/api/fleet")
    .then(res => setFleet(res.data))
    .catch(err => console.error(err));
}, []);
```

To get started, install the dependency and run the app:

```sh
cd userpage
npm install axios
npm run dev

> **Windows PowerShell users:** if you see an error like:
>
> ```
> File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running 
> scripts is disabled on this system.
> ```
>
> either:
>
> 1. run commands with `npm.cmd` (e.g. `npm.cmd run dev`), or
> 2. relax your execution policy once with:
>    ```powershell
>    Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
>    ```
>    and reopen the terminal. This is a PowerShell security feature unrelated
>    to the project.
```

Make sure your backend is running (e.g. on `http://localhost:8000`) and has CORS enabled if needed. You can replace the hard‑coded URL with an environment variable by creating a `.env` file and using `import.meta.env` in Vite.

### Local authentication (demo)
Two new pages, `Login` and `Register`, handle authentication. The `Login` page accepts an email/username and password, while the `Register` page collects a username, email, optional phone, and password. For demonstration the data is sent to the `/users/login` and `/users/register` endpoints and on success a token is stored in `localStorage` under `currentUser`.

(The previous `UserLogin` component has been kept as a legacy redirect to `/login`.)

```sh
npm install bcryptjs
```

> **Note:** This is purely client‑side and not secure; replace with a real backend for production.

### Starting the backend server
A simple Express/MongoDB backend has been added in the `backend/` folder. It exposes `/api/*` routes that the front‑end consumes.

1. `cd backend` and install its dependencies:
   ```sh
   npm install express mongoose cors dotenv
   # optional: nodemon for development
   npm install -D nodemon
   ```
2. Create a `.env` file inside `backend/` with at least:
   ```dotenv
   MONGO_URI=mongodb://localhost:27017/your-db-name
   PORT=8000     # defaults to 8000 if not set
   ```
3. Run the server:
   ```sh
   npm run start:backend    # from the project root
   # or cd backend && node server.js
   # use `npm run dev:backend` for nodemon hot reloading
   ```

When the backend is running, the front‑end (started via `npm run dev`) will be able to call it using the base URL defined in `.env` (see `VITE_API_BASE_URL`).


---

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
