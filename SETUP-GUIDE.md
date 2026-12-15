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

### Auto-plan my day (new in 7.2)
On the Today page, press **Auto-plan** (or the button in the 🗓️ card). The app fits your unfinished tasks into today's free time:
- Urgent deadlines and bigger tasks go first. Major tasks go in your best focus hours.
- Breaks go in between, with a longer break after about 2 hours of work.
- Add classes, work shifts and meals under **Busy times** so tasks go around them. You can also import them from an Apple or Google Calendar file.
- When you finish, skip or run over a task, the rest of the day reshuffles by itself. Tasks that didn't fit get priority in tomorrow's plan.
- **Send to Calendar** puts the plan in Apple Calendar (download) or Google Calendar (one link per block).
- In the evening, **Plan tomorrow** sets up the next day. Change hours, task lengths and breaks with the ⚙️ button. To give one task its own length, edit it and fill in **Time needed**.

### Study with a buddy (new in 7.3)
On the Today page, press **Study with a buddy**. Pick Maya, Leo, Aiko or Sam, choose what you'll finish, and press **Start session together**.
- Your buddy studies next to you, checks in at the minutes you pick (10 and 20 to start with), talks out loud (you can turn that off) and chats any time you write to them.
- Stuck? Press **I'm stuck** for a 2-minute first step.
- Show up on time (to your auto-plan time, or the time you booked with your buddy) to grow your on-time streak. Your buddy remembers your projects and what you said you'd do last time.
- **Camera is optional and off.** Press **Camera on** to see yourself in the corner like a video call. It stays on your device and nothing is recorded or saved.
- **Sounds** opens your Focus audio for rain, café-style noise and more.

### Optional: real AI chat (free Google Gemini key)
1. Open https://aistudio.google.com/apikey and sign in with your Google account.
2. Press **Create API key** and copy it.
3. In the app: **Study with a buddy** › **Smarter chat with free AI** › paste the key › **Save and test**. You should see a ✅.

The key is saved only in that browser on that device. It is not in your GitHub files or your backups, so do this once on each device. With AI on, your chat messages go to Google to get replies, and if the camera is on you can press **Let (name) see my desk** to send one photo. Google's free tier has daily limits. When they run out, the buddy switches back to its built-in replies.

**Even more private (optional):** if you don't want the key on your devices at all, add a secret named `GEMINI_KEY` with your key to the free relay below. Then paste the relay link into **Advanced › Relay URL** in the AI section too.

### New in 7.6: one real cat that feels like yours
The 5 real-cat clips now all show **the same cat**: a fluffy Siamese-tabby with silvery stripes and blue eyes, filmed by one person over several years (free on Wikimedia Commons). Its starting name is **Misty**. Tap a name idea or type your own. It has a mood (blissful, content, playful, hungry, lonely, sleepy) and a **care streak**: pet, feed or play with it every day. You get bonus coins at 3, 7, 14 and 30 days.
To update, upload the whole **cats** folder again too (it has the new clips), plus index.html and sw.js.

### New in 7.5
- **💭 Ideas tab (brain dump):** type or paste anything. Each line becomes a to-do, idea or note. Pin, search, tick off, or press **→ Task** to send a to-do to Spare Tasks.
- **Task details:** press **+ Add details** under any 1-3-5 task (or the ✏️ button) to write what you have to do. Your study buddy sees them too.
- **Planner fixes:** busy times now have a **Which day** date (it picks the day you're planning). Plans update by themselves when you add tasks or busy times. Spare Tasks without a due date now fill leftover time (you can turn that off in ⚙️).

### Calendar sync: your shared calendars update by themselves (new in 7.4)
The planner can read your iCloud, Google or Outlook calendars and plan your tasks around them. It refreshes them every time you open the app (at most every 3 hours, and every 20 minutes while it's open). Phones don't let web apps run while they're closed, so the refresh happens the next time you open the app.

**Step 1: make the free relay (one time, about 10 minutes).** iCloud doesn't let websites read calendars directly, so a tiny free "relay" fetches them for your app.
1. Go to https://dash.cloudflare.com and make a free account.
2. In the menu, open **Compute (Workers)** › **Workers & Pages** › **Create** › **Create Worker** (the "Hello World" one is fine). Name it `gacha-relay` and press **Deploy**.
3. Press **Edit code**, delete everything, paste the code below and press **Deploy**.
4. Copy the link it shows, like `https://gacha-relay.yourname.workers.dev`.
5. Optional, for the AI: **Settings › Variables and Secrets › Add**, type `Secret`, name `GEMINI_KEY`, paste your Gemini key, then **Deploy**.

```js
const cors={'access-control-allow-origin':'*','access-control-allow-headers':'content-type','access-control-allow-methods':'GET,POST,OPTIONS'};
const CAL_HOSTS=/(^|\.)(icloud\.com|google\.com|outlook\.com|office365\.com|live\.com)$/;
export default{async fetch(req,env){
  if(req.method==='OPTIONS')return new Response(null,{headers:cors});
  const q=new URL(req.url).searchParams.get('ics');
  if(q){ // calendar sync
    let t;try{t=new URL(q.replace(/^webcal:/i,'https:'));}catch(e){return new Response('Bad link',{status:400,headers:cors});}
    if(t.protocol!=='https:'||!CAL_HOSTS.test(t.hostname))return new Response('Not allowed',{status:403,headers:cors});
    const r=await fetch(t.toString(),{headers:{'user-agent':'Mozilla/5.0 (calendar sync)'}});
    return new Response(await r.text(),{status:r.status,headers:{...cors,'content-type':'text/calendar; charset=utf-8','cache-control':'no-store'}});
  }
  if(req.method!=='POST'||!env.GEMINI_KEY)return new Response('Relay is running',{headers:cors});
  const j=await req.json();const base='https://generativelanguage.googleapis.com/v1beta/models'; // optional AI
  const r=j.list?await fetch(base+'?pageSize=200&key='+env.GEMINI_KEY)
    :await fetch(base+'/'+encodeURIComponent(j.model)+':generateContent?key='+env.GEMINI_KEY,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(j.body)});
  return new Response(await r.text(),{status:r.status,headers:{...cors,'content-type':'application/json'}});
}};
```
This relay only fetches calendar links from iCloud, Google and Outlook, so strangers can't use it for anything else.

**Step 2: get each calendar's link.**
- **iPhone/iPad:** Calendar app › **Calendars** › ⓘ next to the calendar › turn on **Public Calendar** › **Share Link…** › **Copy**.
- **Mac:** Calendar › right-click the calendar › **Share Calendar…** › tick **Public Calendar** › copy the link.
- **Calendars other people share with you:** only the owner can turn on Public Calendar. Ask each of them to do the steps above and send you the link.
- **Google:** calendar.google.com › ⚙️ Settings › pick the calendar › **Secret address in iCal format**.
- **Outlook:** Settings › Calendar › Shared calendars › **Publish a calendar** › copy the ICS link.

Anyone with a public link can see that calendar, so only share those links with people you trust.

**Step 3: add them in the app.** Open the 🗓️ card's **⚙️ Planner settings** › **Synced calendars**. Paste the relay link in **Relay URL**, then for each calendar type a name, paste its link and press **Add calendar**. You'll see "Synced … · N events". Untick **Plan around** for any calendar you only want to see, like birthdays. All-day events show at the top of your plan but don't block time.

The calendar links are saved in the app's data, so they come along when you use Export/Import backup to set up another device. The relay link does too.

### Critters (new in 7.3)
The capsule prizes are now 12 original critters, each with 3 forms (36 in all). Your partner critter gets XP from every task (Major 50, Minor 25, Mini 10) and every focus minute, and evolves at 100 and 300 XP. Finishing a Major task brings a free wild catch. The things you collected before were turned into critters of the same rarity, so you don't lose anything.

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

## New in 7.6.2 (study buddy fixes)

- **Free AI limit:** if Google's free limit runs out, you get one short note instead of a pile of warnings. The buddy keeps chatting with built-in replies and the AI turns itself back on when the limit resets (a minute later for the per-minute limit, around midnight Pacific time for the daily one). The status line under the chat shows when. If the newest Gemini model has no free quota on your key, the app switches to one that does.
- **No more repeated messages:** the mic sends what you said once, and the same message sent twice within a few seconds is ignored.
- **Voice on/off:** press **🔊 Voice on / 🔇 Voice off** at the top of the study buddy screen. With voice off, your buddy only writes in the chat.
- **Leave call really leaves:** your buddy stops talking and stops checking in. Your focus timer keeps running on the main screen so you don't lose your rewards; stop it there if you want. Open the buddy again to rejoin.
- **Mystery timer** in the call now shows minutes and seconds, so it no longer looks stuck.

## New in 7.6.3

- Your buddy now remembers the real name of what you worked on last time, instead of saying "your task".
- "Better late than never" only shows when you agreed on a time with your buddy ("See you in 30 min") and came more than 10 minutes late. Starting a planned task later than the planner said no longer counts as late.

## New in 7.6.4 (auto-plan catches up)

- When a planned block ends and the task isn't ticked off, the planner moves it to the next free time today. This now also works when the app was closed: open it and every missed block is moved at once, with its full time.
- If your work hours are over, unfinished tasks move to the top of tomorrow's plan.
- On a new day, the planner makes today's plan by itself and puts yesterday's unfinished tasks first.
- This needs **Auto-reshuffle** on (planner settings ⚙️). It is on by default.
