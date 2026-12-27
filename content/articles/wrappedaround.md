---
title: "Wrapped Around - My Workaround for Year-Round Listening Tracking"
authors: ["Austin Mirando"]
date: "2026-12-02"
summary: "WrappedAround, a personal Spotify listening analytics platform tied directly to my account. The goal was simple: own my listening data year-round so I never have to wait until December for Spotify Wrapped."
tags: [SpotifyWrapped, SoftwareEngineering, Python, NextJS, PostgreSQL, DataEngineering, BuildInPublic]
---

This morning, Spotify Wrapped came out, and, to no surprise to me or anyone who knows me, my top artist was Sabrina Carpenter, whom I placed in the top 0.01% of global listeners (#12,628) for in 2026.

A few weeks ago, I found myself frustrated that I couldn't view my full yearly listening history, let alone my lifetime stats, even with a stats.fm account and Spotify’s weekly listening data. Being the music addict I am, I had to make sure my favorite artist was locked in at #1 before Wrapped dropped, right?

That’s when I built WrappedAround, a personal Spotify listening analytics platform tied directly to my account. The goal was simple: own my listening data year-round so I never have to wait until December for Spotify Wrapped.

To put it simply, WrappedAround combines historical backfill (importing Spotify Extended Streaming History & Account Data JSON exports) with live automated tracking going forward.

How it works under the hood:

 • Automated Ingestion (Python + GitHub Actions): A scheduled GitHub Actions workflow polls Spotify’s recently-played endpoint every 30 minutes, handles rate limits gracefully, and writes new plays using a MAX(played_at) cursor.

  • Clean, Idempotent Data (SQLite → Supabase Postgres): Every play deduplicates on (track_id, played_at) so re-running backfills or overlapping polls never inflates stream counts. It also preserves raw ms_played durations so "counted stream" thresholds (like 30s+) can be adjusted dynamically at query time instead of dropping data at ingestion.

  • Read-Only Dashboard (Next.js, TypeScript, Tailwind CSS on Vercel): Displays top artists, tracks, and albums, daily listening volume, a day-by-hour listening heatmap, and a recent plays feed with custom date ranges. Best part: the frontend stays strictly read-only with zero Spotify OAuth credentials exposed in production.

Every project is a learning moment, no matter how much AI you use along the way. Building WrappedAround was no different: from battling Spotify for Developers' app setup and OAuth permissions, to orchestrating Google Antigravity agents to build out the frontend and backend, to migrating local SQLite data to Supabase Postgres and wiring up GitHub Actions.

Check out the code on GitHub: [https://github.com/austinhttps/wrappedaround](https://github.com/austinhttps/wrappedaround)

Check out the live website: [https://wrapped.austinmirando.com/](https://wrapped.austinmirando.com/)

(And if you're curious how much you actually listen at 2 AM, building your own heatmap is a fun, and slightly humbling, weekend project.)