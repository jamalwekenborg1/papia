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
- **70 dagelijkse lessen** in 8 categorieën; grammatica wordt stap voor stap geïntroduceerd.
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
- **Grammatica: 40 onderwerpen** in 7 groepen (zinnen bouwen, tijden, willen/kunnen/moeten, vraagwoorden,
  verbindingswoorden, voorzetsels, zinsbouw) met uitleg, ezelsbruggetjes, voorbeelden en een quiz.
  Naast ta, a, lo, ke, mester, por, no, tin, pasobra, pero, i, unda, kiko, ken, kuantu ook:
  mi/bo/e/nos/boso/nan, e/un, meervoud -nan, bezit (su), tabata, kon, kaba, sa, tin ku, ku, pa, na, di,
  mas … ku en de gebiedende wijs. Zinsbouw: woordvolgorde, ja/nee-vragen, bijvoeglijk naamwoord
  achteraan, esaki/esei, plaats van tijdwoorden, ku (die/dat), si (als), ora (toen/wanneer),
  no … nada/nunka en tambe/tampoko.
- **Zinsbouw-pagina:** kleurgecodeerde bouwtekening (wie – doet – wat – waar – wanneer), een zin die
  stap voor stap groeit, zes gouden regels en 22 ontlede zinnen.
- **Bouwen met blokken:** zet zinsdelen op de goede plek; daarna zie je welke rol elk blok heeft.
- **Grammatica-training:** invulvragen, **Goed of fout?** (zie jij de fout?) en **Zin ombouwen**
  (verleden tijd, ontkennend, meervoud, vraag maken…).
- **Ezelsbruggetjes-pagina:** 9 grote geheugensteunen (tijdlijn A–TA–LO, de K-familie, Keus–Power–Meester,
  NA–DI–PA–KU, …), omdraaikaarten voor alle 40 onderwerpen en een ezelsbruggetjes-quiz.
- **28 praktische gesprekken** met vertaling aan/uit, oefenmodus en interactief meespelen.
- **Audiospeler** voor MP3: afspelen, pauzeren, opnieuw, herhalen (loop), snelheid, zoeken; ook eigen MP3's openen.
- **Voortgang:** statistieken, moeilijkste items, instellingen, back-up exporteren/importeren, resetten.
- **Ter controle:** lijst van alle twijfelachtige vertalingen (oranje ⚠-label in de app).

## Inhoud

| | Aantal |
|---|---|
| Flitskaarten | 308 |
| Zinnen | 334 |
| Grammatica-onderwerpen | 40 |
| Grammatica-invulvragen | 132 |
| "Goed of fout?"-zinnen | 58 |
| "Zin ombouwen"-opdrachten | 36 |
| Zinnen met blokken (zinsbouw) | 22 |
| Reactieparen ("Wat antwoord je?") | 60 |
| Herhalingsvragen totaal (automatisch uit de databank) | 2072 |
| Gesprekken | 28 |
| Lessen | 70 |

Lessen en audio toevoegen: zie **[DATABANK.md](DATABANK.md)**.

## Over de taal

De inhoud gebruikt de **Curaçaose** variant en spelling (bijv. *ke* i.p.v. Arubaans *kier*,
*siña*, *Kòrsou*). Alles wat niet met zekerheid bevestigd is, is gemarkeerd met
`review: true` en verschijnt in de app onder *Meer → Ter controle*. Laat deze items nakijken
door een moedertaalspreker voordat je ze als definitief beschouwt.
