# Luis Germán | Website v2

A standalone reproduction of the public homepage at https://luisgerman.dev. The original hero photo, Rubik typography, copy, current-year footer, particle interaction and typed messages are retained. About, Skills, and Portfolio are shown as plain desktop labels: the live site has no sections or destinations for them. The footer uses the build year. The static export does not require a node server in production. No analytics, backend, or external runtime font requests are added.

## Run locally (Node 24)

```sh
npm ci
npm run dev
npm run build
npm run typecheck
npm audit
```

Open http://localhost:3000 for development. The production files are under `out/`; preview them with `python3 -m http.server 8080 --directory out` if Python is installed. Netlify configuration is included but does not deploy anything by itself. Use a separate preview project before changing the current site.

Rubik is distributed under the SIL Open Font License in `public/fonts/OFL.txt`. The hero background is the original from the live site.

