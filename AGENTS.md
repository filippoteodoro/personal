# AGENTS.md — filippoteodoro.com

## Project overview

Personal website for Filippo Teodoro at https://filippoteodoro.com.
Next.js 15 App Router, Tailwind CSS 4, deployed on Vercel.

## Critical: single source of truth

**`lib/content.ts` is the only file to edit for bio/social/metadata changes.**

It drives: page text, Open Graph tags, Twitter card, JSON-LD schema, social nav links, and `/llms.txt`. Never hardcode bio content or social URLs elsewhere.

## File map

| File | Purpose |
|---|---|
| `lib/content.ts` | Bio, social links, metadata — edit this for content changes |
| `app/page.tsx` | Homepage JSX and the JSON-LD graph (WebSite, ProfilePage, Person), built from `lib/content.ts` |
| `app/layout.tsx` | Root layout: font (SF Mono), metadata, deferred analytics |
| `app/globals.css` | Tailwind import + reCAPTCHA badge hidden |
| `app/icon.tsx` | PNG favicon (32×32) via ImageResponse — edit text/colors here |
| `app/sitemap.ts` | Auto-generates `/sitemap.xml` |
| `app/robots.txt/route.ts` | `/robots.txt` with the `Content-Signal` line (search and AI answers allowed; no statement on training) |
| `lib/siteMarkdown.ts` | The site as Markdown, built from `lib/content.ts` |
| `app/llms.txt/route.ts` | `/llms.txt`, generated at build time from `lib/siteMarkdown.ts` |
| `app/index.md/route.ts` | `/index.md`: the same Markdown as `text/markdown`; also served at `/` for `Accept: text/markdown` |
| `app/components/ContactForm.tsx` | Client form: reCAPTCHA token → verify API → Web3Forms |
| `app/components/DeferredContactForm.tsx` | Loads the form when it nears the viewport (IntersectionObserver) or on click |
| `app/components/DeferredAnalytics.tsx` | Loads GA4 and Vercel Analytics after a delay or on the first key or pointer input |
| `app/api/verify-captcha/route.ts` | Server-side reCAPTCHA v3 token verification |
| `next.config.ts` | Security headers, the `Link` header that points agents to the Markdown files, the Markdown and `/favicon.ico` rewrites |

## Contact form flow

1. User submits form → `window.grecaptcha.execute()` fires client-side (the form itself is lazy-loaded by `DeferredContactForm.tsx`)
2. Token sent to `/api/verify-captcha` → verified against Google (score ≥ 0.5)
3. If valid → form submits directly from browser to Web3Forms API
4. Web3Forms delivers email to inbox

**Why split?** Web3Forms is behind Cloudflare — server-to-server calls get blocked. Browser requests work fine.

## Environment variables

The list and its meaning live in `README.md` § Environment variables and `.env.example`. `RECAPTCHA_SECRET_KEY` is
the only secret: it is read only by `app/api/verify-captcha/route.ts`. Never expose it.

## Dark mode

Automatic via Tailwind `dark:` variants + `prefers-color-scheme`. No toggle. Theme color meta tag set in `app/layout.tsx` viewport export so mobile browser chrome matches.

## Font

**SF Mono** (local OTF, regular and bold, loaded via `next/font/local`). Font files live in `app/fonts/`. To change:
1. Update import and variable in `app/layout.tsx`
2. Update `loadFontData` path and `fontFamily` and the font `name` in `app/icon.tsx`

## Deployment

Push to `main` → Vercel auto-deploys. No manual steps needed.
Remote: `https://github.com/filippoteodoro/personal`

## Commands

```bash
npm run dev      # local dev server
npm run build    # production build with type check (run before pushing)
```

## Do not

- Do not add `console.log` or debug code before committing
- Do not hardcode social URLs or bio text outside `lib/content.ts`
- Do not commit `.env.local`
- Do not use `git push --force` on `main`
