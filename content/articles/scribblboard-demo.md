---
title: "ScribblBoard - My Alernative Open-Source Whiteboard"
authors: ["Austin Mirando"]
date: "2026-12-15"
summary: "I considered cost more than I wanted to spend, so I built Scribblboard: a collaborative whiteboard with drawing tools, sticky notes, images, and offline persistence."
tags: [SoftwareDevelopment, React, TypeScript, WebDevelopment, StudentProjects]
---

I went looking for a whiteboard app and ended up building one.

Microsoft's retirement of its standalone Whiteboard apps sent me looking for alternatives. The options I considered cost more than I wanted to spend, so I built Scribblboard: a collaborative whiteboard with drawing tools, sticky notes, images, and offline persistence.

Here's the stack behind it:

• React and TypeScript for the interface and application logic.

• Konva.js for interactive canvas rendering.

• Yjs conflict-free replicated data types (CRDTs) for synchronizing shared board state between collaborators.

• IndexedDB for storing board data locally and supporting offline persistence.

The project includes freehand drawing, shapes, text, image insertion, live peer cursors, and board exports. It also supports grouping, alignment tools, frames, and starter templates for layouts such as Kanban boards and flowcharts.

Building it gave me a practical reason to work through interactive canvas behavior, collaborative editing, shared application state, and local data persistence. There's a lot to consider when a board needs to respond to drawing and editing while keeping its state synchronized across collaborators.

What started as a problem with the tools available to me became a project I could use to develop those skills and continue improving over time.

The source is on GitHub if you'd like to take a look. I'd welcome feedback on the implementation or how you would approach collaborative canvas state.

Repo: [https://github.com/austinhttps/scribblboard](https://github.com/austinhttps/scribblboard)

Live Demo: [https://board.austinmirando.com/](https://board.austinmirando.com/)