# Gacha 1·3·5: put it online, install it, connect Trello and calendars

## 1. Put it online with GitHub Pages (free)
1. Sign in at github.com (make a free account if you need one).
2. Press **+** (top right) › **New repository**. Name it `gacha135`, choose **Public** (free Pages needs public), and press **Create repository**.
3. On the new repo page, press **uploading an existing file**. Drag in everything from the `github-pages` folder (unzip `gacha-135-github-pages.zip` first): `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`. Press **Commit changes**.
4. Go to **Settings › Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and folder **/ (root)**, then **Save**.
5. Wait 1 to 2 minutes and refresh. Your link appears at the top: `https://YOUR-USERNAME.github.io/gacha135/`

### Updating the app later (every time I send you a new version)
1. Download the new zip from the chat and unzip it.
2. Open your repo on github.com (`github.com/YOUR-USERNAME/gacha135`).
3. Press **Add file › Upload files**.
4. Drag in **index.html** and **sw.js** (dragging all the files is fine too). GitHub replaces the old files with the same names.
5. Scroll down and press **Commit changes**.
6. Wait 1 to 2 minutes. Open your app link and refresh. On iPhone/iPad, close the app fully and reopen it (sometimes twice) to get the new version.
7. To check it went live: in the repo, the **Actions** tab shows a green tick when the site has updated.

Your tasks, coins, pets and Trello connection are kept: they live in each device's browser, not in the files.

### Adding the real cat videos (one time)
1. Open your repo on github.com (`github.com/YOUR-USERNAME/gacha135`) and press **Add file › Upload files**.
2. Drag in the whole **cats** folder from the zip (drag the folder itself, not just the videos, so it keeps the name `cats`). Also drag in **index.html**.
3. Press **Commit changes**, wait 1 to 2 minutes, then open your app link and refresh.
4. In the app go to **Pets**, open your cat and press **🎥 Real cat**. The five clips (relaxing, being petted, eating, playing, sleeping) play by themselves.

The videos only show on the GitHub Pages link, not when you open the HTML file straight from your computer. Clips you add yourself in **🎬 My cat clips** still win over the built-in ones on that device.

## 2. Install it on each device
- **iPhone / iPad:** open your link in **Safari** › Share button › **Add to Home Screen**.
- **Android:** open it in **Chrome** › ⋮ menu › **Add to Home screen** (or **Install app**).
- **Mac:** Safari › **File › Add to Dock**. Or in Chrome, the install icon at the right of the address bar.
- **Windows / Chromebook:** Chrome or Edge › install icon in the address bar (or ⋮ › **Cast, save and share › Install page as app**).

It opens like a normal app and works offline after the first visit.

**Important:** each device keeps its own tasks, coins and collection. To move everything to another device: Settings › **Export backup** on the old one, then **Import backup** on the new one. Trello is a good shared list between devices too, since every device can pull the same cards.

## 3. Connect Trello (one time per device)
1. Open https://trello.com/apps/admin and press **New**. Name it "Gacha 1-3-5", pick your workspace, add your email, and for the iframe connector URL paste your app link. Press **Create**.
2. Open the **Trello Auth / API key** tab and press **Generate a new API key**. Copy the key.
3. In the same tab, under **Allowed origins**, add `https://YOUR-USERNAME.github.io` and save.
4. In the app: **Settings › Trello**, paste the key, press **Connect Trello**, then **Allow** on Trello's page. You come back connected.
5. Pick your board, the list new tasks go to, and what happens when you finish a task.

Then use the **Trello** button on the Today page:
- **Bring cards in:** tick cards and they land in Spare Tasks (list name becomes the category, due date comes along).
- **Send tasks out:** tick tasks and they become cards in your chosen list.
- Finishing a linked task in the app ticks the card off in Trello (or moves it to your Done list).

## 4. Calendars
Press **Add to Calendar** on the Today page:
- **Apple Calendar:** press **Download for Calendar** and open the file.
- **Google Calendar:** press the **Google** link next to any event to add it, or import the downloaded file at calendar.google.com › Settings › **Import & export** (on a computer).
- **Bring events in:** the "Bring events from Apple or Google Calendar" link imports an exported `.ics` file, turning the next 30 days of events into Spare Tasks.


## 5. HQ tab (new in version 7)
Tap **HQ** at the top. It shows:
- **Your day at a glance:** weather, your Major task, tasks due, steps, calories and water in one list.
- **Weather:** tap **📍 Use my location** (allow it when asked) or type a city. Free, from Open-Meteo.
- **Meals:** type what you ate, like `2 eggs, toast, 1 cup coffee`, then Add › Save meal. Unknown foods: press **Look up** (Open Food Facts) or type `300 kcal`.
- **Workouts:** pick a type, minutes, Log. Earns coins.
- **Weight:** type it and Save today. A chart appears after two days.
- **Water:** tap the glasses.
- **News from your pixel cat:** add topics (e.g. biology, cats), press Refresh. Pick the cat's colour.
- **Goals:** set your calorie, protein, steps, exercise and water goals.

## 6. Apple Watch / Health sync (free iPhone Shortcut, set up once)
1. Open **Shortcuts** on your iPhone › **+** › name it **Gacha Sync**.
2. Add **Find Health Samples** › Type **Steps** › Start Date **is today**. Add **Calculate Statistics** › **Sum**.
3. Repeat step 2 for **Exercise Minutes** and **Active Energy**.
4. (Optional) **Find Health Samples** › Type **Weight** › Sort by Start Date › Latest First › Limit 1.
5. Add a **Text** action: type `GACHA:steps=` then tap the Steps "Statistics" result, type `;ex=` + Exercise result, `;kcal=` + Active Energy result, `;weight=` + Weight.
6. Add **Copy to Clipboard**.
7. Each evening: run **Gacha Sync** (or say "Hey Siri, Gacha Sync"), open the app › **HQ** › **📋 Paste Health sync**.

Tip: Shortcuts › Automation › **+** › Time of Day (e.g. 9 PM) › Run "Gacha Sync" makes step 7 a one-tap paste.

## 7. Real cat videos
Break Corner › Pets › **🎥 Real cat** › **🎬 My cat clips**: add videos for Relaxing, Being petted, Eating, Playing, Sleeping (free clips: pexels.com or pixabay.com, or your own cat). For all devices: upload them to a **cats** folder in the repo as `idle.mp4`, `pet.mp4`, `eat.mp4`, `play.mp4`, `sleep.mp4`.
