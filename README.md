# YaMaSkill’s

Skills matrix (ILUO), training needs, operator allocation and Yamazumi line balancing.
React 18 + React Router 6 + Context API. Plain CSS. No backend, no Axios, no UI libraries.

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Routes
| Path | Access | Page |
|---|---|---|
| `/` | Public | `pages/public/PublicDashboard` |
| `/login`, `/signup` | Public only (logged-in users go to `/dashboard`) | `pages-auth/` |
| `/dashboard` | Protected | `pages/dashboard/Dashboard` |
| `/skills-matrix` | Protected | `pages/skills-matrix/Matrixboard` |
| `/yamazumi` | Protected | `pages/yamazumi/Yamazumi` |
| `/yamazumi/input` | Protected | `pages/yamazumi/Yamaziniboard` (times, takt, operator allocation) |

Flow: Public home → Get Started → Signup → Login → Dashboard → Skills Matrix / Yamazumi → Logout.

## Where things are
- `context/Mystore.jsx`: one Context holding auth (signup, login, logout) and app data (skill scores, Yamazumi times, allocation, takt). `hooks/useMyStore.js` and `hooks/useAuth.js` read it.
- `auth/Protected.jsx`: route guard. `layouts/Main.jsx` (navbar + footer) and `layouts/AuthLayout.jsx` (login/signup frame).
- `constants/`: departments, 24 operations, ILUO levels and score thresholds (I < 40 ≤ L < 65 ≤ U < 85 ≤ O).
- `data/`: 100 demo employees, demo scores, initial Yamazumi times and allocation (seeded, same every load).
- `utils/`: helpers for levels, stats, storage, hashing, formatting.

## Notes
- Accounts and data are stored in this browser (localStorage). Passwords are hashed with SHA-256 in the browser, which is fine for a demo but not real security. A production version needs a server.
- "Continue with Google" is not included because it needs a Google client ID and a server to verify the token.
- Matrix cells and Yamazumi inputs save automatically. "Reset demo data" on the Skills Matrix restores the originals.
