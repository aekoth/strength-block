# Strength Block

8-week strength program and meal plan for Dakota, Slade and Adam. Plain static files, no build step.

**Live app:** https://aekoth.github.io/strength-block/

## Add it to an Android home screen

1. Open the live URL in Chrome.
2. Tap the three-dot menu, then **Add to Home screen** (or **Install app**).
3. Tap **Install**. It opens full screen like an app and works offline after the first visit.

## Update maxes or bodyweight for everyone

Numbers cannot be changed on the phones. They all come from `lifters.json` in this repo, so every phone shows the same values. Ask Slade to change them.

1. On GitHub, open `lifters.json` and tap the pencil icon to edit it.
2. Change the lifter's `bw`, `bench`, `squat` or `dead` and commit.
3. The app reads the file every time it opens with a connection, so the new numbers show up on the next open of each phone.

## If the app itself changes

Every open with a connection downloads the newest version in the background. It shows on the following open, no reinstall needed.

## What stays on each phone

Checkmarks, finished days, grocery ticks, the chosen lifter and the last week and day viewed are stored in the phone's browser only. They are not shared or backed up. Maxes and bodyweight are not stored per phone; they always come from `lifters.json`.

## If an update does not appear

The app keeps a cached copy so it can open offline, so a new version can take one extra open to show up. Close the app fully and open it again. If it still looks old:

- Chrome: Settings, Site settings, All sites, find `aekoth.github.io`, tap **Clear & reset**, then open the app again.
- Or open the live URL in a normal Chrome tab and pull down to refresh, then reopen the installed app.

Clearing site data also clears the checkmarks and lifter pick on that phone. Maxes come straight back from `lifters.json`.
