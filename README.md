<img src="docs/media/logo.svg" width="72" alt="Logo med bokstavene kh og en oransje prikk på mørk bakgrunn" />

# Portefølje

[![CI](https://github.com/Khhashi/portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Khhashi/portfolio/actions/workflows/ci.yml)
[![CodeQL](https://github.com/Khhashi/portfolio/actions/workflows/codeql.yml/badge.svg?branch=main)](https://github.com/Khhashi/portfolio/actions/workflows/codeql.yml)
[![Pages](https://github.com/Khhashi/portfolio/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/Khhashi/portfolio/actions/workflows/pages.yml)
[![Lisens: MIT](https://img.shields.io/badge/Lisens-MIT-e8795d)](LICENSE)
![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33)

Porteføljen til Khalid Hashi, fullstack-utvikler i Oslo. Siden viser prosjektene mine med opptak på stor skjerm og mobil, tall fra GitHub, litt om meg og hvordan du kan ta kontakt. Den er laget med Next.js, React og TypeScript, og ligger på GitHub Pages.

**[Live demo ↗](https://khhashi.github.io/portfolio/)** | **[Last ned CV](https://khhashi.github.io/portfolio/cv/khalid-hashi-cv.pdf)** | **[Arkitektur](docs/ARCHITECTURE.md)** | **[Sikkerhet](SECURITY.md)** | **[Bidra](CONTRIBUTING.md)**

## Se siden

Forhåndsvisningene viser siden på stor skjerm og mobil. Klikk på et bilde for å åpne hele MP4-videoen.

<table>
  <tr><th width="50%">Nett</th><th width="50%">Mobil</th></tr>
  <tr>
    <td align="center"><a href="docs/media/visning-nett.mp4"><img src="docs/media/visning-nett-preview.gif" alt="Porteføljen på stor skjerm. Klikk for hele videoen." width="100%" /></a></td>
    <td align="center"><a href="docs/media/visning-mobil.mp4"><img src="docs/media/visning-mobil-preview.gif" alt="Porteføljen på mobil. Klikk for hele videoen." width="240" /></a></td>
  </tr>
</table>

## Dette er på siden

**Toppen**
- Kollasje med skjermbilder av prosjektene, som flytter seg litt med musa.
- Et rullende bånd med teknologiene jeg bruker.
- Tre tall som teller opp: bidrag, pull requests og tester.

**Prosjektene**
- Helsekvalitet, Nordly, Møteplass og bidragene til eInnsyn hos Digitaliseringsdirektoratet (Digdir).
- Opptak på stor skjerm og mobil som spilles når de er synlige. Trykk for å åpne demoen.
- Videoene finnes som WebM og MP4, så de spilles i alle nettlesere.

**Om meg og kontakt**
- Utdanning, verktøy og en kort presentasjon.
- E-postknapp som åpner Gmail med adressen utfylt, med egen knapp for å kopiere adressen.
- Knapp for å laste ned CV-en som PDF.
- Prosjektkarusell med kort i samme størrelse. Bla med piler, punkter eller sveip på mobil.
- Klokka i Oslo nederst på siden.

**For alle**
- Menyen viser hvor du er, og en linje øverst viser hvor langt du har kommet.
- Med «redusert bevegelse» står alt stille, og alt innhold vises med en gang.
- Siden virker uten mus og med skjermleser, og er sjekket med axe.

## Teknologi

Next.js 16, React 19 og TypeScript · Tailwind CSS 4 · Vitest, Playwright og axe · GitHub Actions, CodeQL og Dependabot · GitHub Pages

## Kjør siden på din maskin

Du trenger Node.js 22.

```bash
npm ci
npm run dev
```

Åpne `http://localhost:3000`.

### Kjør testene

```bash
npm test
npm run lint
npx tsc --noEmit
npx playwright install chromium
npm run build && npm run e2e
```

Du trenger bare å installere Chromium første gang du kjører nettlesertestene.

GitHub Actions kjører alle sjekkene på hver pull request. Når `main` endres, bygges siden og legges på `gh-pages`, som GitHub Pages viser.

## Slik er koden delt opp

| Mappe | Innhold |
|---|---|
| `src/content` | Tekst, prosjekter, tall og bilder. Endre innholdet her. |
| `src/components` | Én komponent per del av siden, med egen CSS |
| `src/lib` | Ren logikk med tester: lenker, kopiering, telling og bevegelse |
| `src/hooks` | `useInView` og `useReducedMotion` |
| `e2e` | Nettlesertester for mobil og stor skjerm |
| `public` | Bilder, logoer og videoer |

## Sikkerhet og personvern

- Siden er statisk. Den har ingen server, innlogging, database eller sporing.
- Skriftene ligger i prosjektet, så siden henter ingenting fra Google.
- Lenker til andre nettsteder åpnes i ny fane med `rel="noopener noreferrer"`, og bare `https`-lenker godtas.
- CodeQL ser etter sikkerhetsfeil. CI stopper ved alvorlig sårbare pakker.
- Alle GitHub Actions er låst til en bestemt commit.

Les [sikkerhetspolicyen](SECURITY.md) for flere detaljer.

## Dokumentasjon

- [Arkitektur](docs/ARCHITECTURE.md): hvordan siden er bygget, og hvorfor
- [Bidra](CONTRIBUTING.md)
- [Sikkerhetspolicy](SECURITY.md)
- [Endringslogg](CHANGELOG.md)
- [Retningslinjer for god oppførsel](CODE_OF_CONDUCT.md)
- [MIT-lisens på norsk](LICENSE) ([engelsk original](LICENSE.en.md))
