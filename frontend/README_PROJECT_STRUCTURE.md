# Frontend Project Structure (Vite + React)

```
frontend/
├── public/              # Static files (favicon, etc.)
├── src/
│   ├── assets/         # Images, icons, static assets
│   ├── components/     # Reusable React components
│   ├── pages/          # Page-level React components (route targets)
│   ├── services/       # API calls and service logic
│   ├── utils/          # Utility/helper functions
│   ├── App.jsx         # Main App component
│   ├── App.css         # Global styles
│   ├── index.css       # Entry styles
│   └── main.jsx        # Entry point (ReactDOM.render)
├── package.json        # Project dependencies and scripts
├── vite.config.js      # Vite configuration
└── ...
```

## Notes
- Place all reusable UI elements in `components/`.
- Place route/page components in `pages/`.
- Use `services/` for API requests (e.g., user, reservation, auth services).
- Use `utils/` for helpers (e.g., date formatting, validators).
- Keep only necessary starter files. Remove or replace Vite/React demo files.
