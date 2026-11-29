# CLAUDE.md — portfolio-frontend

React 18 + Vite + TypeScript + shadcn/ui + Tailwind, npm. Default branch `main`.
**Vercel auto-deploys from GitHub `main`**. Work on a branch (Vercel gives branches preview URLs).

## Commands

```bash
npm ci
npm run dev        # http://localhost:5173
npm run lint       # eslint
npm run build      # or build:dev
```

- No automated tests exist; `npm run lint` and `npm run build` are the checks.
- Needs `VITE_API_BASE_URL` (backend origin) in `.env`.
- The `@/` alias maps to `src/`.
- Scaffolded with Lovable (`lovable-tagger` runs in dev mode). `src/components/ui/` is generated shadcn code: add components with the shadcn CLI rather than hand-writing them.

## Structure

- Single-page portfolio: `pages/Index.tsx` composes the section components (`Hero`, `About`, `Experience`, `Projects`, `Skills`, `Education`, `Contact`, ...). Project detail pages live under `/projects/*` (`App.tsx`).
- API calls go in `src/services/v1/<domain>/{routes,types}.ts`; backend URL/endpoints in `services/v1/common/backend.ts`.
- `utils/webrtc-debug.ts`: connectivity diagnostics and the TURN config helper.
- SPA rewrites in `vercel.json`.

## Voice widget (talks to `../portfolio-backend`)

`VoiceWidget` → `hooks/use-chat.ts`: fetches TURN credentials (`POST /api/v1/portfolio-agent/turn-credentials`), opens an `RTCPeerConnection`, posts the SDP offer and ICE candidates to `/webrtc/offer` (mounted by FastRTC).

**ICE rule:** candidates are buffered until `setRemoteDescription()` completes, or FastRTC rejects them as "unknown connection". Keep this when refactoring.
