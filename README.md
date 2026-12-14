# Akash Kanagala — Portfolio

Robotics portfolio: dark by default (with a light-mode switch), a scroll-driven 3D hero, a photo slideshow, project case studies, and a WhatsApp contact flow. Next.js 16 (App Router), Tailwind 4, Framer Motion, React Three Fiber, Lenis smooth scroll.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Deploying to Vercel

Push to the GitHub repo that Vercel is connected to. Vercel builds every push; no config needed. Pushing to `main` updates the live site.

## Where the content lives

- `src/data/content.ts` — identity, projects and case studies, skills, timeline, hero slideshow photos (`heroSlides`)
- `src/app/globals.css` — the palette (`:root` is light, `html[data-theme="dark"]` is dark)
- `public/projects/MEDIA_GUIDE.txt` — exactly which picture or video goes in which folder

## Pictures, videos and links

- Put files in `public/projects/<folder>/` using the names in `MEDIA_GUIDE.txt`. Missing files are hidden automatically.
- Keep each video under about 20 MB; photos around 1600 px wide.
- Project buttons (GitHub, demo, Hugging Face): add `repo` or `links` to the project in `src/data/content.ts`.
- Your photo for the hero and Driver profile: `public/profile.jpg`.
- Driver page gallery: drop any picture or video into `public/moments/` and it appears automatically; the file name is its caption, or put a longer one in `public/moments/captions.json` (`{ "file.mp4": "Caption" }`). Videos should have no sound (`ffmpeg -i in.mp4 -an -vcodec libx264 -crf 28 out.mp4`).

## Resume

The default is `public/resume/Akash_Kanagala_Resume.pdf` (replace the file to update it). To use a link instead, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_RESUME_URL` to a Google Drive "view" link or a GitHub "blob" link; both are converted to direct downloads. On Vercel, set the same variable in Project Settings → Environment Variables.

## Easter eggs

- Press `` ` `` for the terminal — try `help`
- Konami code (↑↑↓↓←→←→BA) triggers a 360 overtake
