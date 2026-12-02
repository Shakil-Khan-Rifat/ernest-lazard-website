# Ernest Lazard · Faith & Fitness

Website concept for Ernest Lazard, a fitness coach in Lafayette, Louisiana, and founder of the E.Lazard Faith and Fitness Foundation, a 501(c)(3) non-profit. The tagline is his own: "The Path to Greatness."

Built with React and Vite. The animations are adapted from [React Bits](https://reactbits.dev): SplitText, BlurText, ScrollReveal, ScrollVelocity, CountUp, Magnet, SpotlightCard, CircularText, TiltedCard, RotatingText, ClickSpark, FadeContent, ShinyText, Squares, Particles (rising embers), DecryptedText, TrueFocus, GlareHover, Stack and StarBorder. Lenis handles smooth scrolling.

## Sections

Hero, a marquee of his TikTok mantras, About and stats, Coaching services, From the Feed (TikTok stills), Train (a draggable stack of his form guides and an interactive 30-second dead hang timer), the Foundation (mission, four pillars, the Come in Camouflage veterans bootcamp, community photos), Scripture, Apparel with shop prices, and Contact.

## Content

- Copy, links, stats, services and prices: `src/data.js`
- Photos: `public/img/`, from his TikTok (@elazard_faithandfitness), Instagram (@elazard_faithandfitness), his foundation site (elazard-faithandfitness.com) and his shop (faithandfitnessapparel.com)
- Stats are the public counts as of December 2026. Coaching rates aren't published, so the services link to Contact.
- Two phone numbers appear online (337-381-6791 on his flyers and WhatsApp, 337-247-7129 on his foundation site). The site uses 337-381-6791. Confirm with Ernest before going live.

## Run locally

```
npm install
npm run dev
```

## Build

```
npm run build
```

The build goes to `dist/` and uses a relative base, so it can be served from any subpath. The page is marked `noindex` while it is a concept.
