# System-Design-Roadmap

A personal tracker for learning system design: 387 interview topics, each marked Beginner, Intermediate or Advanced, with links, notes, images and voice explanations.

## Use it on a Mac
Double-click `start.command`. Everything is saved in the `data/` folder, which is never uploaded to GitHub.

## Use it online (Vercel)
1. Import this repository in Vercel.
2. Under Storage, connect a Neon Postgres database and a **private** Blob store.
3. Add two environment variables: `APP_PASSWORD` (12 or more characters) and `SESSION_SECRET` (32 or more random characters).
4. Deploy, then copy your saved notes from the Mac: `node scripts/move-online.mjs https://your-address.vercel.app`

## Change the topics
Edit `docs/TOPICS.md`, then run `node scripts/build-data.mjs`.
