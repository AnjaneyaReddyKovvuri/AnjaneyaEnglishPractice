# Word Lab

A vocabulary trainer for fluent English speakers who want a richer, more precise vocabulary.
It works as an Android app and as a web page.

**Open in a browser:** https://anjaneyareddykovvuri.github.io/AnjaneyaEnglishPractice/ (progress is kept in that browser).

## What it does

- **Review**: flashcards with spaced repetition (SM-2 style). Rate each word Forgot / Hard / Good / Easy;
  well-known words come back after weeks, missed ones the same day. 10 new words a day by default.
- **Quiz**: 10-question rounds: pick the meaning, fill the gap in a real sentence, or find the nearest synonym.
  Missed words go back into today's reviews.
- **Use it**: write your own sentence with a word. In the web version Claude grades it; in the app you compare it
  with the example sentence and usage note.
- **Word bank**: 615 words and phrases, each with definition, example, synonyms, a usage note and German.
  Themes: work, communication, argument, thinking, character, emotion, description, change, quantity, time,
  phrasal verbs, idioms (incl. Latin phrases like *de facto*) and commonly confused pairs (*affect/effect*,
  *flaunt/flout*, *discreet/discrete*). Search, filter by theme or stage, and add your own words.
- **Progress**: every word coloured by mastery, reviews over the last 30 days, streak, and new-words-per-day setting.
- **German alongside**: every word has its German equivalent (nouns with der/die/das) and a German version of the
  example sentence, with German pronunciation. Quizzes add English ↔ German questions. Turn it off in **Progress**.
- **Say it**: pronounces words with the phone's text-to-speech voice.
- **Daily reminder** (Android): a notification at the time you choose (default 19:00) saying how many words are due
  and roughly how long it will take. It stays quiet on days with nothing to do, and survives a phone restart.
  Set it in **Progress → Daily reminder**.

Progress is stored on the device. Use **Word bank → Copy backup / Restore** to move it between devices.

## Install on Android

Download `WordLab.apk` from the latest [release](../../releases) (or the `WordLab-apk` artifact of a
[workflow run](../../actions)), open it on the phone and allow installing from this source.

## Project layout

```
web/                  the app itself: index.html + words.js (the word list)
app/                  Android wrapper: a WebView that serves web/ from bundled assets
.github/workflows/    builds the APK on every push; attaches it to releases for v* tags
```

To add words, edit `web/words.js` (fields: `w` word, `p` part of speech, `d` definition, `e` example,
`s` synonyms, `n` usage note, `t` theme, `g` German word, `ge` German example).

## Build locally

Requires JDK 17 and the Android SDK (platform 35).

```
./gradlew assembleRelease
# APK: app/build/outputs/apk/release/app-release.apk
```

The release build is signed with the debug key so it installs directly. Before publishing to the Play Store,
set up your own signing key. APKs built on different machines use different debug keys, so uninstall before
installing a build from another machine.
