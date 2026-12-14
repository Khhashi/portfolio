# Arkitektur

Porteføljen er én statisk side. Den bygges med Next.js og legges på GitHub Pages.

## Oversikt

```
src/content  →  src/components  →  src/app/page.tsx  →  next build  →  out/  →  gh-pages
   (data)          (visning)          (setter sammen)     (statisk)
```

- **Innhold** ligger i `src/content` som TypeScript-data. Komponentene viser bare det de får.
- **Logikk** som kan testes uten nettleser, ligger i `src/lib`.
- **Bevegelse** samles i `Motion` og `Intro`. Resten av siden fungerer uten dem.

## Beslutninger

### ADR-1: Statisk eksport til GitHub Pages
Siden har ingen data som endrer seg per besøk. `output: "export"` gir ferdige HTML-filer som kan ligge gratis på GitHub Pages. `PAGES_BASE_PATH` gjør at filene virker under `/portfolio`.

### ADR-2: Publisering via gh-pages-grenen
GitHub Pages med kilde «GitHub Actions» må slås på i innstillingene. Workflowen bygger siden og legger `out/` på `gh-pages`, som Pages viser.

### ADR-3: Skrifter fra npm
Inter og Plus Jakarta Sans kommer fra `@fontsource-variable`. Siden gjør da ingen kall til Google.

### ADR-4: Innhold som data
Prosjekter, tall og tekst ligger i `src/content`. Tester sjekker at filene finnes, at lenkene er `https`, og at innholdet henger sammen.

### ADR-5: Bevegelse er pynt
All bevegelse kan slås av. Med `prefers-reduced-motion` vises sluttilstanden med en gang, og uten JavaScript er alt innhold synlig. Bare menyen og fremdriftslinja er med uansett, fordi de hjelper deg å finne fram.

### ADR-6: Video i to formater
Opptakene finnes som WebM (mindre) og MP4 (støttes overalt). De spilles bare når de er synlige.

## Tester

| Nivå | Verktøy | Hva |
|---|---|---|
| Enhet | Vitest | Logikk i `src/lib` og innhold i `src/content` |
| Nettleser | Playwright | Siden på mobil og stor skjerm: meny, lenker, kopiering, intro, redusert bevegelse |
| Universell utforming | axe | WCAG 2.1 AA uten alvorlige feil |
