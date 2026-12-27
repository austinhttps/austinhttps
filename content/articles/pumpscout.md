---
title: "Pump Scout - Online Hackathon"
authors: ["Austin Mirando"]
date: "2026-10-30"
summary: "An online hackathon project submission of PumpScout, a privacy-focused, crowdsourced gas-price map for the U.S."
tags: [Hackathon, BuildInPublic, SoftwareEngineering, PostGIS, Supabase, WisprFlow, WeMakeDevs, WebDevelopment, OpenStreetMap]
---

1,215 words dictated. 15 commits. 4 hours. 0 hands. 🏎️💨

Yesterday, I built and launched my first hackathon project for the "No Hands: The Wispr Challenge" hosted by WeMakeDevs and Wispr Flow. The challenge was simple but bold: if you can speak it, you can create it. The main rule? Develop a working tool mostly through voice dictation, with minimal manual input.

I've always loved road trips, but I get frustrated always trying to predict the best place to stop for gas. So, I decided to create a practical solution. That idea grew into PumpScout, which is a privacy-focused, crowdsourced gas-price map for the U.S.

PumpScout is designed to help road-trippers track fuel costs without needing accounts or signups. It runs entirely on the client side, storing bookmarks and local price data in localStorage. Building it hands-free was challenging but eye-opening. I dictated my architecture notes and coding prompts directly into Wispr Flow, which then fed into GPT-6.1 Sol and Gemini 4 Argon. From idea to launch, I managed to do nearly everything without touching a keyboard.

I didn't want to just create a simple frontend mockup, so I put a lot of effort into making it secure and optimized. Here's what I came up with behind-the-scenes:

The spatial database architecture is powered by Supabase and PostGIS. I built custom spatial endpoints that use ST_MakeEnvelope and index-aware predicates, which make querying active viewports much faster by avoiding full table scans. As for client performance, the app dynamically loads real-time data on OpenStreetMap gas stations. 

To keep the interface smooth, I run Supercluster 8.0.1 inside a dedicated Web Worker, which handles up to 50,000 raw points and only sends visible clusters to Leaflet. The data ingestion pipeline is fully automated with Node.js. It regularly fetches and updates authorized OSM station data for all 50 states plus DC via the Overpass API, with live verification tests to ensure accuracy. Security-wise, public table writes are completely disabled. The public endpoint for crowdsourced reports is protected by database-level rate limiting, which uses a daily salted hash instead of storing user IPs. 

On the pricing front, I wanted to avoid expensive retail API costs, so the map initially shows weekly regional averages reported by the EIA. These are then updated in real time with crowd-sourced, point-in-time data from users. 

Honestly, for a first hackathon, pushing this project to live just by voice felt pretty rewarding. Check out the project here:

Live App: [https://pumpscout.austinmirando.com/](https://pumpscout.austinmirando.com/)

GitHub: [https://github.com/austinhttps/pumpscout](https://github.com/austinhttps/pumpscout)

Demo: [https://www.youtube.com/watch?v=BSyHkxASGMQ](https://www.youtube.com/watch?v=BSyHkxASGMQ)