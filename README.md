# Grace Harvest Church

Minimal public church website built with **Next.js**, **Tailwind CSS**, and **Geist**.

## Colors

| Token | Hex |
| --- | --- |
| Navy | `#14213D` |
| Navy mid | `#1C2C4D` |
| Accent gold | `#C9A227` |
| Accent ink | `#7A5C00` |
| Muted | `#4A5568` |
| Soft | `#D5DCE8` |
| Line | `#E2E8F0` |
| Wash | `#F5F7FA` |

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Cloudflare Workers

Next.js exports the site to `out/`. Cloudflare Workers serves that directory as static assets.

```bash
npm ci
npm run build
npm start
```

Open [http://localhost:8787](http://localhost:8787) to preview the production build.

To publish, authenticate with `npx wrangler login` and run `npm run deploy`.
For a Git-connected Workers project, use `npm run build` as the build command
and `npx wrangler deploy` as the deploy command.
