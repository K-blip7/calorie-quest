# Calorie Quest 🥕

En spillaktig, RPG-inspirert kaloriteller som gjør kaloriregnskap til noe morsommere enn et regneark. I stedet for tall og lister har du en kanin-maskot hvis humør og energi (gulrøtter) reflekterer hvor mye av dagsbudsjettet du har igjen.

## Åpne appen

👉 **[k-blip7.github.io/calorie-quest](https://k-blip7.github.io/calorie-quest/)**

Ingen installasjon, konto eller kloning nødvendig — åpne lenken i nettleseren og appen kjører med en gang. Du trenger kun din egen API-nøkkel (se under) for å aktivere AI-funksjonene.

## Funksjoner

- **Kanin-følgesvenn**: Maskoten reagerer på fremgangen din i sanntid — humør og energimåler (gulrøtter) endres etter hvor mye av kaloribudsjettet som er igjen, og en liten feiringsanimasjon dukker opp når du logger trening.
- **Trykk på kaninen**: Den reagerer på ulike måter og kommer med korte replikker om dagen din, for eksempel økten du nettopp logget. Replikkene lages i appen, uten AI.
- **AI-basert logging**: Ta bilde av maten (eller skriv navnet), så estimerer AI-modellen kalorier automatisk. Den kjenner også igjen trening, for eksempel et bilde av treningsklokka eller et skjermbilde fra Garmin Connect, og leser av aktive kalorier, distanse, tid og sted når det står i bildet. Støtter både **Claude** (Anthropic) og **Gemini** (Google) — du velger selv og bruker din egen API-nøkkel.
- **AI-coach**: Får daglige, personlige tilbakemeldinger basert på dagens logg, den siste uka, streaks og treningsmål.
- **Daglige quests**: Enkle mål som "Logg 3 måltider", "Tren én gang" og "Hold budsjettet" — gir en følelse av fremgang utover selve tallene.
- **Hurtigvalg**: Matvarene du har logget oftest den siste måneden ligger klare på forsiden, så du kan legge dem til med ett trykk.
- **Historikk**: Se uke for uke i en graf eller hele måneden i en kalender. Trykk på en dag for å se hva du logget, rette feil eller legge til noe du glemte.
- **Streaks**: Sporer både antall dager på rad innenfor kaloribudsjettet og antall uker på rad treningsmålet er nådd. Uka som pågår, bryter ikke treningsstreaken før den er over.
- **Eget budsjett og treningsmål**: Du setter selv daglig kaloribudsjett og hvor mange dager i uka du vil trene.
- **Valgfri profil**: Alder, kjønn, vekt, mål, aktivitetsnivå og notater gjør rådene fra AI-coachen mer personlige. Du kan også velge hvor lange rådene skal være, og under «Avansert» endre hvordan coachen svarer.
- **Lyst og mørkt tema**: Velg selv, eller la Auto følge innstillingen på telefonen.
- **Fungerer som app (PWA)**: Kan installeres på hjemskjermen på mobil/desktop, fungerer offline for grensesnittet takket være en service worker.

## Personvern: ingen data sendes til noen server

Calorie Quest har **ingen backend og ingen server vi kontrollerer**. Appen er ren HTML/CSS/JavaScript som kjører 100 % i din egen nettleser.

- **Lagres kun lokalt** i nettleserens `localStorage` på din enhet: profil (alder, vekt, notater), mat- og treningslogg (opptil 720 dager), streaks, valgt tema og API-nøkkelen din. Ingenting av dette sendes til oss — det finnes ingen database å sende det til.
- **Sendes direkte til AI-leverandøren, ikke via oss**: Når du analyserer et bilde eller en tekst, eller får råd fra coachen (som bruker profilen, dagens logg, mat- og treningsloggen for de siste 7 dagene, summer for de siste 30 dagene og streakene dine), sendes forespørselen direkte fra nettleseren din til Anthropic sin eller Googles API, med din egen API-nøkkel. Ingen mellomliggende server ser eller lagrer dataene dine.
- **Gratisnivået til Gemini**: Bruker du Gemini gratis, kan Google bruke det du sender (matbilder, tekst, logg og profilopplysninger som vekt) til å forbedre produktene sine.
- Sletter du nettleserdataene (eller trykker "Slett all logg og statistikk" i innstillinger), er informasjonen borte for godt — det finnes ingen sky-backup å hente den fra.

## Skaffe og sette inn API-nøkkel

Du trenger én nøkkel — enten fra Anthropic (Claude) eller Google (Gemini). Begge fungerer like godt for bilde- og tekstanalyse.

### Alternativ A: Claude (Anthropic)

1. Gå til [console.anthropic.com](https://console.anthropic.com) og logg inn / opprett en konto.
2. Gå til **API Keys** i menyen → **Create Key**.
3. Kopiér nøkkelen (starter med `sk-ant-...`) — den vises kun én gang.
4. Åpne Calorie Quest → tannhjul-ikonet (⚙, øverst til høyre) → under **AI-leverandør**, velg **Claude** → lim inn nøkkelen i feltet → trykk **Lagre**.

Merk: Anthropic krever at det legges inn betalingskort/forhåndsbetalt kreditt på kontoen (pay-as-you-go) — det finnes ikke et gratisnivå.

### Alternativ B: Gemini (Google)

1. Gå til [aistudio.google.com/apikey](https://aistudio.google.com/apikey) og logg inn med en Google-konto.
2. Trykk **Create API key** (eller **Get API key**).
3. Kopiér nøkkelen (starter med `AIza...`).
4. Åpne Calorie Quest → tannhjul-ikonet → under **AI-leverandør**, velg **Gemini** → lim inn nøkkelen i feltet → trykk **Lagre**.

Google AI Studio har en gratis kvote, så dette er det enkleste alternativet å komme i gang med. Merk at Google kan bruke data fra gratisnivået til å forbedre produktene sine (se [Personvern](#personvern-ingen-data-sendes-til-noen-server)).

## Installer som app på mobilen

Appen er en PWA (Progressive Web App) og kan installeres som en vanlig app-ikon på hjemskjermen — uten app-butikk.

### Android

1. Åpne [lenken over](https://k-blip7.github.io/calorie-quest/) i Chrome, Vivaldi eller en annen Chromium-basert nettleser.
2. Trykk **"Installer app"** hvis det dukker opp i adressefeltet, eller åpne meny-ikonet (⋮) → **"Installer app"** / **"Legg til på startskjerm"**.
3. Bekreft. Appen dukker nå opp som et eget ikon på hjemskjermen og åpnes uten adressefelt/nettleser-UI.

### iPhone / iPad (iOS)

1. Åpne lenken i **Safari** (PWA-installasjon virker kun via Safari på iOS — ikke Chrome eller andre nettlesere, dette er en begrensning fra Apple).
2. Trykk på del-ikonet (firkant med pil opp) nederst.
3. Velg **"Legg til på Hjem-skjerm"** → **Legg til**.
4. Appen dukker nå opp som et eget ikon på hjemskjermen.

## Kjøre lokalt (for utviklere)

De fleste trenger ikke dette — bruk lenken over. Dette er kun relevant hvis du vil endre koden selv.

Appen er en enkelt selvstendig HTML-fil — ingen bygg-steg eller avhengigheter kreves.

1. Klon repoet
2. Server mappen med en enkel statisk filserver (kreves for at manifest og service worker skal fungere — å åpne `index.html` direkte med `file://` fungerer ikke):
   ```bash
   python3 -m http.server 8080
   ```
3. Åpne `http://localhost:8080` i nettleseren
4. Gå til innstillinger og legg inn din egen API-nøkkel for Claude eller Gemini for å aktivere AI-analyse og coach

## Teknisk

Ren HTML/CSS/JavaScript uten rammeverk eller bygg-verktøy:

- `index.html` — hele appen (UI, logikk og styling i én fil)
- `manifest.json` — PWA-manifest (ikoner, navn, tema)
- `sw.js` — service worker for caching/offline-støtte
- `icons/` — app-ikoner

## Lisens

CC0-1.0 — se [LICENSE](LICENSE).
