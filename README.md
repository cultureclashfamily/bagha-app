# Bagha: learn Sylheti

The Bagha app for iPhone and Android, built with Expo (React Native).

## Try it on your phone (free)

You need a computer (Mac or Windows) and your phone on the same Wi‑Fi.

1. Install **Node.js** (the "LTS" version) from nodejs.org.
2. Install the free **Expo Go** app on your phone (App Store or Google Play).
3. Download this project: on GitHub, press the green **Code** button, then **Download ZIP**, and unzip it.
   (Or, if you use git: `git clone https://github.com/cultureclashfamily/bagha-app`.)
4. Open Terminal (Mac) or Command Prompt (Windows) in the project folder and run:

   ```
   npm install
   npx expo start
   ```

5. A QR code appears. On iPhone, scan it with the Camera app. On Android, scan it from inside Expo Go.
   Bagha opens on your phone. Changes to the code show up straight away.

If your phone can't connect, run `npx expo start --tunnel` instead.

## What's in it

- `src/app/` – the screens (Meet Bagha, onboarding, home, path, lesson, scores, learners, demo tools)
- `src/content.ts` – every phrase, its meaning and spelling, and the lesson path
- `assets/audio/` – the family's recordings, one per phrase
- `assets/img/` – Bagha's pictures
- `src/store.ts` – happiness, streaks and scores (saved on the phone)

## Not yet built

- Accounts and progress saved online
- Recording your own voice in the "Say it" step
- Subscriptions
- Bagha's video animations
- Lessons from the Sylheti book
