# Calorie Quest 🥕

A playful, RPG-inspired calorie tracker that makes counting calories more fun than a spreadsheet. Instead of just tables and numbers, you get a bunny companion whose mood and energy (carrots) reflect how much of the day's budget you have left.

Available in **English**, **Norwegian** and **German**.

<p align="center">
  <img src="docs/home.png" width="24%" alt="Home screen with the bunny saying something about today's run, the carrot energy meter and remaining calories">
  <img src="docs/week.png" width="24%" alt="Week view with a bar chart of net calories per day against the budget">
  <img src="docs/month.png" width="24%" alt="Month calendar in dark theme showing days within and over budget">
  <img src="docs/coach.png" width="24%" alt="The AI coach with a personal message about the day">
</p>
<p align="center"><sub>Screenshots use made-up example data.</sub></p>

## Open the app

👉 **[k-blip7.github.io/calorie-quest](https://k-blip7.github.io/calorie-quest/)**

No installation, account or cloning needed. Open the link in your browser and the app is ready to use. You only need your own API key (see below) for the AI features.

## Features

- **Bunny companion**: The mascot reacts to your progress in real time. Its mood and energy meter (carrots) change with your remaining calories, and it celebrates when you log a workout.
- **Tap the bunny**: It reacts in different ways and says something short about your day, such as the workout you just logged. The lines are built into the app and use no AI.
- **AI-powered logging**: Take a photo of your food, or type what it is, and the AI estimates the calories. It also recognizes exercise, such as a photo of your sports watch or a screenshot from Garmin Connect, and reads active calories, distance, time and place when they are shown. Supports both **Claude** (Anthropic) and **Gemini** (Google), using your own API key.
- **AI coach**: Get personal feedback based on today's log, the past week, your streaks and your training goal.
- **History**: See each week as a chart or a whole month as a calendar. Tap a day to see what you logged, correct mistakes or add something you forgot.
- **Daily quests**: Simple goals such as "Log 3 meals", "Work out once" and "Stay within budget".
- **Quick add**: The foods you have logged most often over the past month are ready on the home screen, so you can add them with one tap.
- **Streaks**: Tracks days in a row within your calorie budget and weeks in a row that you reach your training goal. The current week doesn't break your training streak until it is over.
- **Your own budget and training goal**: You set your daily calorie budget and how many days a week you want to train.
- **Optional profile**: Age, gender, weight, goal, activity level and notes make the coach's advice more personal. You can also choose how long the advice should be, and change how the coach replies under "Advanced".
- **Three languages**: Follows your phone's language, or choose one yourself in settings. The AI replies in the same language.
- **Light and dark theme**: Choose one, or let Auto follow your phone.
- **Works as an app (PWA)**: Install it on your home screen. Everything except the AI features also works offline.

## Privacy

Calorie Quest has **no backend and no server that we control**. The app is plain HTML, CSS and JavaScript running entirely in your browser.

- **Stored only on your device**, in the browser's `localStorage`: your profile, food and exercise log (up to 720 days), streaks, settings and API key. None of it is sent to us, and there is no database to send it to.
- **Sent directly to the AI provider you choose**: When you analyze a photo or text, the request goes straight from your browser to Anthropic or Google with your own API key. It includes your weight, if you have entered it, to estimate exercise calories. When you ask the coach for advice, it includes your profile, today's log, your food and exercise log for the past 7 days, totals for the past 30 days and your streaks.
- **Gemini's free tier**: If you use Gemini for free, Google may use what you send (food photos, text, logs and profile details such as weight) to improve its products.
- **No backup**: If you clear your browser data, or tap "Delete all logs and statistics" in settings, the log is gone for good.

The app loads nothing from third parties, and a content security policy only lets it contact the two AI providers.

## Getting an API key

You need one key, from either Anthropic (Claude) or Google (Gemini).

The key is stored unencrypted in your browser. Create a separate key just for this app, set a spending limit with the provider, and don't enter it on a device you share with others. If you think someone else has seen it, delete it at the provider and create a new one.

### Option A: Claude (Anthropic)

1. Go to [console.anthropic.com](https://console.anthropic.com) and sign in or create an account.
2. Open **API Keys** and choose **Create Key**.
3. Copy the key (it starts with `sk-ant-...`). It is only shown once.
4. In Calorie Quest, tap the gear icon (⚙, top right). Under **AI provider**, choose **Claude**, paste the key and tap **Save**.

Using the API is paid, and is billed separately from a Claude subscription.

### Option B: Gemini (Google)

1. Go to [aistudio.google.com/apikey](https://aistudio.google.com/apikey) and sign in with a Google account.
2. Choose **Create API key**.
3. Copy the key.
4. In Calorie Quest, tap the gear icon. Under **AI provider**, choose **Gemini**, paste the key and tap **Save**.

Google AI Studio has a free quota, which makes this the easiest way to get started. See [Privacy](#privacy) for how Google may use data from the free tier.

## Install it on your phone

### Android

1. Open [the app](https://k-blip7.github.io/calorie-quest/) in Chrome, Vivaldi or another Chromium-based browser.
2. Open the menu (⋮) and choose **Install app** or **Add to Home screen**.
3. Confirm. The app gets its own icon and opens without the address bar.

### iPhone and iPad

1. Open [the app](https://k-blip7.github.io/calorie-quest/) in **Safari**.
2. Tap the share icon (a square with an arrow pointing up).
3. Choose **Add to Home Screen**, then **Add**.

## Running it locally

You only need this if you want to change the code. There is no build step and there are no dependencies.

1. Clone the repository.
2. Serve the folder with a static file server. The service worker doesn't work if you open `index.html` directly from disk.
   ```bash
   python3 -m http.server 8080
   ```
3. Open `http://localhost:8080` in your browser.

### Files

- `index.html` – the whole app: UI, logic and styling in one file
- `manifest.json` – PWA manifest (icons, name, theme)
- `sw.js` – service worker for caching and offline use
- `icons/` – app icons
- `fonts/` – the Rajdhani font ([SIL Open Font License](fonts/LICENSE.txt))
- `docs/` – screenshots for this page

### Translations

All texts are in the `I18N` object in `index.html`, with the same keys for every language. When releasing a new version, update the version number in `index.html` and `sw.js`.

## License

CC0-1.0 – see [LICENSE](LICENSE). The font in `fonts/` has its own license.
