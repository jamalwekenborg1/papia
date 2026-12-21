# Papia – leer Curaçaos Papiamentu 🏝️

Mobiele leerapp (installeerbare PWA voor iPhone en Android) gebouwd met
React, TypeScript, Vite en Tailwind CSS. Werkt volledig offline nadat de app
één keer geladen is. Alle voortgang wordt lokaal op het apparaat bewaard.

## Starten

```bash
npm install
npm run dev        # ontwikkelserver
npm test           # unit-tests (databank, herhalingssysteem, antwoordcontrole)
npm run build      # productiebuild in dist/ (incl. service worker)
npm run preview    # build lokaal bekijken op http://localhost:4173
npm run e2e        # end-to-end test in Chromium (na build), incl. offline
npm run icons      # app-iconen opnieuw genereren uit public/icons/icon.svg
```

## Installeren op je telefoon

De app wordt bij elke push naar `main` automatisch gebouwd en gepubliceerd op
GitHub Pages (`.github/workflows/deploy.yml`). Eenmalig instellen:
**Settings → Pages → Source: GitHub Actions**. Het adres wordt dan
`https://<gebruikersnaam>.github.io/papia/`.

- **iPhone:** open in Safari → Deel → *Zet op beginscherm*.
- **Android:** open in Chrome → menu → *App installeren* (of via *Meer → Installeer Papia* in de app).

## Functies

- **Dashboard** met dagplan (les, herhaling, 10 flitskaarten), dagdoel, XP, streak en weekgrafiek.
- **45 dagelijkse lessen** in 8 categorieën; grammatica wordt stap voor stap geïntroduceerd.
- **Gespreksbasis:** hoe je een gesprek begint, antwoordt, terugvraagt ("I bo?"), doorvraagt en afsluit.
- **Wat antwoord je?** – reageer op wat iemand zegt (kiezen, omgekeerd raden of zelf typen).
- **Speel het gesprek** – de ander praat, jij kiest steeds wat je terugzegt (met hint bij een fout).
- **Gesprek op volgorde** – zet de zinnen van een gesprek in de goede volgorde.
- **Woord van de dag** op het dashboard en **14 prestaties (badges)** op de voortgangspagina.
- **Oefeningen:** meerkeuze, woorden verbinden, zinnen bouwen (woorden aantikken), zelfstandig vertalen
  (vergevingsgezind voor hoofdletters, accenten en kleine typfouten, met "mijn antwoord klopt ook").
- **Herhalingsmodus** zonder nieuwe grammatica: alleen items met grammatica die je al geleerd hebt.
- **Slim herhalingssysteem** (Leitner): fouten komen binnen de sessie terug én vaker in latere sessies.
- **Flitskaarten** NL → Papiamentu en andersom, per categorie, slim of willekeurig.
- **Grammatica** (ta, a, lo, ke, mester, por, no, tin, pasobra, pero, i, unda, kiko, ken, kuantu)
  met uitleg, ezelsbruggetjes, voorbeelden en een quiz.
- **28 praktische gesprekken** met vertaling aan/uit, oefenmodus en interactief meespelen.
- **Audiospeler** voor MP3: afspelen, pauzeren, opnieuw, herhalen (loop), snelheid, zoeken; ook eigen MP3's openen.
- **Voortgang:** statistieken, moeilijkste items, instellingen, back-up exporteren/importeren, resetten.
- **Ter controle:** lijst van alle twijfelachtige vertalingen (oranje ⚠-label in de app).

## Inhoud

| | Aantal |
|---|---|
| Flitskaarten | 284 |
| Zinnen | 227 |
| Grammatica-invulvragen | 46 |
| Reactieparen ("Wat antwoord je?") | 60 |
| Herhalingsvragen totaal (automatisch uit de databank) | 1418 |
| Gesprekken | 28 |
| Lessen | 45 |

Lessen en audio toevoegen: zie **[DATABANK.md](DATABANK.md)**.

## Over de taal

De inhoud gebruikt de **Curaçaose** variant en spelling (bijv. *ke* i.p.v. Arubaans *kier*,
*siña*, *Kòrsou*). Alles wat niet met zekerheid bevestigd is, is gemarkeerd met
`review: true` en verschijnt in de app onder *Meer → Ter controle*. Laat deze items nakijken
door een moedertaalspreker voordat je ze als definitief beschouwt.
