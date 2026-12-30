# Mohamed Azab

Portfolio and printable resume for [iamazab.vercel.app](https://iamazab.vercel.app/).
The Next.js App Router generates the homepage, resume and case studies at build time.
TypeScript validates project data. GSAP loads in the browser only when motion is allowed.

## Run locally

Use Node.js 22 or 24 with npm. No secrets or database are needed. The build downloads Instrument Sans and JetBrains Mono using next/font, then serves the files locally.

```sh
npm ci
npm run dev
```

Open http://localhost:3000/#top. For a production build and full regression suite, stop the dev server and run

```sh
npx playwright install chromium
npm run check
npm start
```

The check runs ESLint, strict TypeScript, next build and Playwright. The tests start the built application on 127.0.0.1:3147. Set CHROMIUM_PATH to an existing compatible browser binary if needed. Run npm test alone against an existing build. Screenshots go to the ignored screenshots directory. Browser coverage includes mobile through widescreen, navigation, email copying, all four interactive examples, animation controls, print styles, metadata, accessible names and contrast via axe, reduced motion, a mobile resource budget and navigation without JavaScript. Automated checks do not establish full WCAG compliance.

## Structure

- app/ owns routes, metadata, social image, sitemap and print entry point.
- features/work/model.ts defines the typed project catalog. Each unique slug becomes a page. Keep the original case IDs stable for existing hash links.
- features/work/view-model.ts derives the route, metadata title and next project without client state. Work.tsx renders the index. features/work/demos/ holds small interactive examples shared by the index and detail pages. They use local sample data, send no input to a service and make no changes to the products. Booking times use a fixed week and IANA time zones. The interview transcript is a silent visual simulation.
- features/profile/ owns biography, expertise and career history. features/contact/ renders native email and social links, with clipboard support in a small client component.
- components/sections/ contains the homepage introduction. components/ui/ provides navigation, tags, procedural SVG artwork and a motion controller. Motion uses native scrolling, one-shot IntersectionObserver callbacks and GSAP context cleanup. The artwork pauses off screen and when the tab is hidden. Visitors can also pause it, or use their system motion preference to disable autoplay. Page content is visible before hydration.
- styles/ contains shared tokens, responsive rules and print styles. Tailwind utilities handle the resume layout.
- public/ retains existing public image paths. The new WebP files are resized versions of the supplied portrait.
- tests/ contains production browser checks.

To add work, append a Project in features/work/model.ts. Use a stable slug, specific evidence and a demo key. Add new keys to DemoId and register the corresponding component in demos/Examples.tsx. The work index, static pages, sitemap and resume all read from this catalog.

## Existing Vercel project

Keep the repository iamazab/portfolio and the current production domain. NEXT_PUBLIC_SITE_URL defaults to https://iamazab.vercel.app. Only override it when intentionally changing the canonical origin.

Push a review branch to the connected GitHub repository and check the Vercel preview. Alternatively, use the official Vercel CLI in this directory. Authenticate in your own browser with the link provided by the CLI. Do not share account credentials.

```sh
npx vercel login
npx vercel whoami
npx vercel teams list
```

Set TEAM to the owner’s team slug. Confirm the existing domain assignment before deploying.

```sh
npx vercel api /v4/aliases/iamazab.vercel.app --scope "$TEAM"
```

Use the returned projectId as PROJECT_ID and verify the project name and scope. Stop if the project or domain cannot be verified. Target the ID directly to avoid creating a new project.

```sh
npx vercel project inspect "$PROJECT_ID" --scope "$TEAM"
npx vercel deploy --project "$PROJECT_ID" --scope "$TEAM" --non-interactive
```

Check the preview at /#top, /work/hiring-agents, /resume and /sitemap.xml. Merge the reviewed branch into the existing production branch, or stage the same checked source with the command below.

```sh
npx vercel deploy --project "$PROJECT_ID" --scope "$TEAM" --prod --skip-domain --non-interactive
```

After checking the staged production URL, run `npx vercel promote "$STAGED_URL" --scope "$TEAM"` and verify https://iamazab.vercel.app. Never commit .vercel or account credentials.
