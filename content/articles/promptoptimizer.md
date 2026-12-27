---
title: "Prompt Optimizer - A Way to Save AI Tokens"
authors: ["Austin Mirando"]
date: "2026-12-10"
summary: "Built a website tool that helps save money by optimizing AI token usage."
tags: [PromptEngineering, AI, Artifical Intelligence, LLM, NextJS, TypeScript, OpenSource, DeveloperTools]
---

Today, I built an open-source AI prompt optimizer with Next.js and Tailwind CSS, with some help from my trusty partner Antigravity. Who doesn't want to save money and fix a problem they run into on the daily?

In short, the web app counts prompt tokens, estimates input costs, and helps optimize prompts for various AI models. Having access to a handful of AI models can make it hard to track token usage, context windows, and costs. From personal experience, I found that some prompt optimizers either charge for their API usage or cut so much that important details get lost.

Prompt Optimizer offers four ways to refine a prompt:

1. Chrome’s built-in AI runs in supported desktop browsers.

2. An optional Qwen2.5-0.5B-Instruct model runs locally in the browser with WebGPU or WebAssembly and is cached for later use. Props to HuggingFace for providing the model download requests!

3. Bring your own API key to use cloud models. The optimizer model stays separate from the target model, so rewrites can be tailored to the model you plan to use. The API keys never reach my website's servers as it stays in your browser's cache.

4. A deterministic local fallback works offline (Web Workers).

One of the hardest parts was getting rewrites to preserve the details that matter, and making the changes easy to review. Early versions interpreted “make it tighter” as “summarize,” dropping crucial prompt details. Afterwards, I added a Balanced (default) and Compact option so users can choose if they want to optimize their prompt by removing filler words or to decrease token usage.

Here are a few things I learned:

1. Separating the optimizer model from the target model can help control costs and tailor rewrites to the intended model. I learned this all too well when I originally connected my website to my Gemini 4 Neon API key and ran out of API requests after 2 prompts.

2. Browser-based inference with WebGPU, WebAssembly, or Chrome’s Prompt API can make AI tools possible without paying for every inference on a backend. Who knew you could run local AI through Chrome?

3. A good rewrite preserves structure and constraints; fewer tokens alone don’t make a better prompt.

Repo: [https://github.com/austinhttps/promptoptimizer](https://github.com/austinhttps/promptoptimizer)

Website: [https://prompt.austinmirando.com/](https://prompt.austinmirando.com/)