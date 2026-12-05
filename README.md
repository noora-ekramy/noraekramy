# noraekramy.com

Source for [noraekramy.com](https://noraekramy.com), the portfolio of Nora Ekramy, Applied AI Engineer.

The site carries case studies of production AI systems (client names omitted), writing on how those systems are designed, the NEUROPHONE BCI publication, and the open-source repos being built in public.

## Where things live

| Content | File |
|---|---|
| Identity, roles, skills, publication | `content/site.ts` |
| Case studies | `content/work.ts` |
| Writing | `content/writing.ts` |
| Open-source repos and their status | `content/opensource.ts` |

Sections are in `components/sections/`; the shared motion layer is in `components/motion/` and `lib/motion.ts`. Inner pages use `components/PageShell.tsx`. Page metadata goes through `lib/seo.ts`, and link-preview images are generated from `lib/og.tsx`.

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build, fails on type errors
npm run typecheck
```

Built with Next.js 16, React 19, TypeScript, Tailwind CSS and Framer Motion. Deployed on Vercel from `main`.

## Contact

[nora@youtiva.com](mailto:nora@youtiva.com) · [LinkedIn](https://www.linkedin.com/in/nora-ekramy-89b2681b4) · [GitHub](https://github.com/noora-ekramy)
