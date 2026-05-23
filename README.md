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

## Share online (GitHub Pages)

Your dad can open a normal website link — no GitHub account needed.

### One-time setup

1. Create a **public** repo on GitHub: [github.com/new](https://github.com/new)  
   - Name: `hetambachtshuisje-prototype`  
   - Leave “Add a README” **unchecked** (you already have one locally)

2. Push this project (replace `YOUR_USERNAME`):

```powershell
cd c:\Users\colin\Projects\hetambachtshuisje-prototype\hetambachtshuisje-prototype
git remote add origin https://github.com/YOUR_USERNAME/hetambachtshuisje-prototype.git
git push -u origin main
```

3. On GitHub: **Settings → Pages → Build and deployment**  
   - Source: **GitHub Actions** (not “Deploy from branch”)

4. After the first push, the **Deploy to GitHub Pages** workflow runs (~1 min).  
   The live URL will be:

   `https://YOUR_USERNAME.github.io/hetambachtshuisje-prototype/`

Send that link to your dad. Every `git push` updates the site automatically.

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
