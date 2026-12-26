# FitBegin Home Page

## Project overview
A responsive fitness club home page built to match the reference design (`home-demo.png`).

Sections: header and navigation, hero, top facilities, about, services, fitness club promo, trainers, testimonials, blog and footer.

Interactions: smooth-scroll navigation with active-link highlighting, mobile menu, booking and information dialogs, form validation, selectable blog categories, hover effects, scroll reveal, count-up figures and looping decorative animations. Animations are switched off when the visitor prefers reduced motion.

## Technology used
- Next.js 16.5.3 (App Router, statically generated)
- React 19.3.1
- Plain CSS with custom properties (`app/globals.css`)
- Exo font, self-hosted
- react-icons

## Installation instructions
Requires Node.js 20.9 or newer.

```bash
git clone <your-repository-url>
cd fitbegin
npm install
```

## Development command
```bash
npm run dev      # http://localhost:3000
```

## Build command
```bash
npm run build
npm start        # serves the production build
```

## Deployment instructions
**Vercel:** push the project to GitHub, open vercel.com, choose *Add New > Project*, import the repository, keep the detected Next.js settings and click *Deploy*.

**Netlify:** choose *Add new site > Import an existing project*, select the repository, confirm the build command is `npm run build` and deploy. Netlify detects Next.js automatically.

No environment variables are needed.

## Dependencies
| Package | Version | Purpose |
| --- | --- | --- |
| next | 16.5.3 | Framework |
| react, react-dom | 19.3.1 | UI library |
| react-icons | 5.7.0 | Icons |
| @fontsource-variable/exo | 6.0.0 | Font |

## Project structure
```
app/          layout, page, global styles
components/   one component per section, plus shared dialog and reveal helpers
data/         page text and lists
public/images/
```

## Assumptions
- The reference is a single static desktop screenshot. Tablet and mobile layouts, hover states, animations, menus and dialogs are not shown in it and are interpretations.
- Sizes were measured assuming a 1320px-wide desktop viewport. The layout scales down fluidly to 992px and stays at the same width on larger screens.
- The font was identified by eye as Exo, and icons are the closest matches in react-icons.
- Images were cropped from the screenshot, with backgrounds removed or covered text repainted where needed.
- Page wording is kept as shown in the reference, including "FTAN HARD STYLES" and "Reggie Food", and footer text about cars and routes that does not suit a gym.

## Known limitations
- Images come from a 1100px-wide screenshot, so they look soft on large or high-density screens. Replace them with the original files in `public/images/`.
- There is no backend. The booking and email forms validate input but send and store nothing.
- Only the home page is built. Links to other pages open a short notice.
- Social buttons open the network's home page, as no profile URLs were provided.
- The about photo may be a video in the original design. A still image is used.
