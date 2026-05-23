# Het Ambachtshuisje — Prototype Redesign

Modern multi-page prototype for [hetambachtshuisje.nl](https://hetambachtshuisje.nl/).

## Pages

| Page | File |
|------|------|
| Home | `index.html` |
| Demonstraties | `demonstraties.html` |
| Workshops | `workshops.html` |
| Nieuws galerij | `nieuwsgalerie.html` |
| Agenda | `agenda.html` |

## Preview locally

Open `index.html` in your browser, or run a simple server:

```bash
npx serve .
```

Then visit `http://localhost:3000`.

## Notes

- Uses original site content, logo, and photos via their public URLs
- Photo lightbox — browse with arrows, swipe on mobile, captions, and counter (1 / 8)
- Floating WhatsApp button on all pages
- Subtle wood-grain backgrounds and craft dividers between homepage sections
- Staggered scroll reveals on card and gallery grids
- See [ROADMAP.md](ROADMAP.md) for planned improvements
- Flyer link opens the PDF from the live site
- Agenda includes a simple calendar prototype (`calendar.js`) — add events in the `events` array
- Gallery and news items link to posts on the live site where available
