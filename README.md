# Ankush Diwakar – Senior Test Engineer Portfolio

Live: https://ankushchamatkar.github.io/

A mobile-first portfolio built with plain HTML, CSS and JavaScript, using GSAP for the animations. No build step is needed: push to GitHub Pages and it works.

## Updating content

Almost everything is in **`js/data.js`**:

| What you want to change | Where in `data.js` |
| --- | --- |
| Name, email, phone, LinkedIn, resume path | `personal` |
| Rotating "I test with …" text | `typedRoles` |
| The animated test run in the hero | `heroTerminal` |
| About text and checklist | `about` |
| Jobs | `experience` |
| Achievement cards (`metric` shows a big number) | `achievements` |
| Tool logos | `tools` (icon files are in `assets/icons/`) |
| Skill areas and level bars (`score` = bar width %) | `skills` |
| "How I automate" steps | `pipeline` |
| Projects, learning, education | `projects`, `learning`, `education` |
| Numbers in About | `statistics` |

### Updating your resume
Replace `assets/resume/Ankush_Diwakar_Resume.pdf` with your new PDF **using the same file name**. Every "View resume" and "Download PDF" button picks it up automatically.

### Adding a tool logo
Put an SVG or PNG in `assets/icons/` (for example `cypress.svg`) and add `{ name: "Cypress", icon: "cypress" }` to `tools`.

## Files

```
index.html                    page structure
css/style.css                 colours (light + dark), fonts, components
css/animated-backgrounds.css  section-wise backgrounds
css/animations.css            keyframes, reduced-motion rules
css/responsive.css            breakpoints (mobile first: 480 / 640 / 900 / 1080px)
js/data.js                    all content
js/main.js                    renders content, menu, copy buttons
js/theme.js                   day / night mode (remembers the choice)
js/animations.js              GSAP + ScrollTrigger animations
js/vendor/                    GSAP (stored locally, no CDN needed)
assets/fonts/                 IBM Plex fonts (stored locally)
assets/icons/                 tool logos
assets/images/                profile photo (WebP + JPG) and social share image
assets/resume/                resume PDF
```

## Notes
- Visitors who turn on "reduce motion" on their phone see the final page without animations.
- Day/night mode follows the phone's setting on the first visit, then remembers the visitor's choice.
- `assets/images/hero.png` (1.8 MB) is no longer used. The page uses `profile.webp` (35 KB) instead. You can delete it.
