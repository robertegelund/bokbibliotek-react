# Knausbibliotek (React)

En liten nettside der du kan bla i Karl Ove Knausgårds bøker, søke på tittel og samle favorittene dine i et eget bibliotek. Det finnes også en [TypeScript-versjon](https://github.com/robertegelund/bokbibliotek-react_typescript).

## Funksjoner

- Oversikt over bøkene med omslag, utgivelsesår og beskrivelse (`src/files/knausbooks.js`).
- Søk på tittel.
- Klikk på en bok for å legge den i «Mitt bibliotek». Samme bok kan bare legges til én gang, og du får beskjed hvis den allerede er der.
- Biblioteket åpnes som et panel som kan lukkes med Escape, og antall bøker vises i menyen.
- Statusmeldinger leses opp av skjermleser.

## Teknologi

- React 19 (JavaScript)
- Vite (utviklingsserver og bygg til `build/`)
- Vitest og Testing Library (tester i `src/App.test.jsx`)
- `gh-pages` for publisering til GitHub Pages
- `react-icons` for ikoner

Alle data ligger i koden. Det er ingen server eller database.

## Kom i gang

```bash
npm install
npm start          # utviklingsserver, som standard http://localhost:5173
npm run build      # produksjonsbygg til build/
npm run preview    # server bygget lokalt
npm test           # kjører testene én gang
npm run deploy     # bygger og publiserer build/ til gh-pages-branchen
```

`vite.config.js` bruker relative stier (`base: './'`), slik at bygget fungerer under en undermappe på GitHub Pages. `homepage` i `package.json` peker på <https://robertegelund.github.io/knauslibrary/>. **Usikkert:** det er ikke sjekket om siden er publisert der i dag.

## Struktur

| Fil | Rolle |
|---|---|
| `src/components/BookDataAndSearch.jsx` | Tilstand for søk og bibliotek, og logikken for å legge til og slette |
| `src/components/BookOverview.jsx` | Ett bokkort med omslag og «Lagt til»-overlegg |
| `src/components/Navigation.jsx` | Menyen med søkefelt og bibliotekknapp |
| `src/components/MyLibrary.jsx` | Bibliotekspanelet |
| `src/files/knausbooks.js` | Bokdataene |
