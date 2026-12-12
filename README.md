# Practice

A minimal, dark practice timer for musicians, made for iPhone. It installs to the Home Screen and works offline.

- See how long you have practiced today (HH:MM)
- Start, pause and stop sessions, and name or describe them at any time
- Plan practice for a date, every day or every week, with an optional goal
- Keep a list of topics and tap them into a session's description
- Record voice memos and 1080p videos in a session, then play them back or share them
- Look back through past sessions by day

## Install on iPhone

1. Open the app's GitHub Pages link in Safari.
2. Tap Share, then **Add to Home Screen**.

Sessions, plans and recordings are stored only on the phone. Deleting the app deletes them.

## Host it

It is a static site with no build step. In the repository, go to **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.

## Run it locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.
