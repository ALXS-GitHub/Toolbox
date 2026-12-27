# Toolbox

Public documentation site (Docusaurus, English and French). Content rules, front matter and layout: `README.md`.

## Design: Zinc

This site uses the Zinc design system (`@zinc/ui`, repository ALXS-GitHub/Zinc), in the `autocollant` style, set in
`frontend/src/theme/Root`. Everything visible goes through Zinc's components (`zn-` classes) and tokens: no colour,
radius or size written by hand. The only exceptions are the mockups of other apps on the home page, which keep the look
of their app. Every change is checked in light and in dark. Site profile: `frontend/src/css/custom.scss`.
Reference: skill `zinc:app-ui`, otherwise `frontend/node_modules/@zinc/ui/docs/utilisation.md` and `docs/composants/`.
