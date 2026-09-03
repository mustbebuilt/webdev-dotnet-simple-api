# Step 5: Setting Up the React Client Application

In this step, you will initialize a high-performance React application using **Vite**, configure the API proxy, install icon packages, and set up the design tokens.

---

## 1. Scaffold React Project with Vite

In your workspace root (alongside `SimpleApi`), run:

```bash
npx -y create-vite@latest StaffClient --template react --no-interactive
```

Navigate into the client directory and install dependencies:

```bash
cd StaffClient
npm install
npm install lucide-react
```

---

## 2. Configure Vite Dev Server Proxy

Edit `vite.config.js` to proxy `/api` requests to the .NET backend running on port `5178`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5178',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
```

> [!TIP]
> With the proxy configured, client code can fetch `/api/staff` directly without needing hardcoded hostnames or ports.

---

## 3. Update `index.html`

Update `index.html` with clean typography (Plus Jakarta Sans):

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Staff Manager SPA</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

## 4. Modern Component-Ready Styles (`src/index.css`)

Add clean, responsive layout styles in `src/index.css`:

```css
:root {
  --font-family: 'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  
  --bg-app: #0d1117;
  --bg-card: #161b22;
  --bg-card-hover: #1f242c;
  --bg-input: #0d1117;
  --bg-selected: rgba(99, 102, 241, 0.15);

  --border-color: #30363d;
  --border-focus: #6366f1;

  --text-primary: #f0f6fc;
  --text-secondary: #8b949e;
  --text-muted: #6e7681;

  --accent-primary: #6366f1;
  --accent-primary-hover: #4f46e5;
  --accent-success: #238636;
  --accent-danger: #da3633;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-full: 9999px;

  --shadow-card: 0 4px 12px rgba(0, 0, 0, 0.3);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-family);
  background-color: var(--bg-app);
  color: var(--text-primary);
  min-height: 100vh;
  line-height: 1.5;
}
```

---

⬅️ **Previous**: [04. Testing the API](./04-testing-the-api.md) | ➡️ **Next Step**: [06. Building SPA Components](./06-building-spa-components.md)
