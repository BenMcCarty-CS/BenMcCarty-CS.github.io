---
title: 'electron-ksmd'
description: 'A performance booster in rust for electron applications on Linux'
tech: ['rust', 'electron', 'optimization', 'linux', 'systems-programming']
kind: personal # personal | class | hackathon | research | work
date: 2026-07-23
repo: https://github.com/BenMcCarty-CS/electron-ksmd
# demo: https://example.com
featured: true
order: 1
---

## The Problem

RAM is a valuable resource. Especially now with the prices skyrocketing and code quality generally decreasing. I typically have multiple electron apps open (list at the end). Some of which will put the exact page into memory for each instance.

## How it works

It runs as a daemon that utilizes the Linux kernel's kernel same-page merging feature. It scans memory pages across processes, identifies identical ones, and merges them into one copy-on-write page.
The applications don't see anything different, and the kernel hands them the same page. However the issue is that KSM only scans regions a process has explicitly opted into with `madvise(MADV_MERGEABLE)` -- and why would someone give up **YOUR** RAM for free? So electron-ksmd opts them in for you.

## Roadblocks

Well it didn't go perfectly. Software never does. But here's what encountered:

The kernel rejects `MADV_MERGEABLE` for remote address spaces. So I built a fallback system that uses ptrace injection. It'll attach to a target thread, and have that thread run `madvise(MADV_MERGEABLE)` on itself. But this approach requires `CAP_SYS_PTRACE` which means running as root.

It only works on x86-64 Linux systems with KSM.

KSM is not enabled by default.

Real savings aren't as great as I thought they would be. Electron apps already do something very similar by default, so this only really captures duplicate pages between apps. Real results also vary widely depending on what apps are running, their versions, and how many are open.

## Results

Well it does work, I saw real savings of around 15 MB per minute (mostly remerging previously merged pages), a net gain of 10 MB. But the results aren't what I was hoping for, but I suppose it's a pretty cool proof of concept, and a good opportunity for me to learn some Rust, systems programming, and pass some time! Let me know if you use it and what results you end up getting, I'd love to get some more benchmarking data.

## Affected Programs

- Slack
- Discord
- Notion
- VS Code
- Signal
- Figma
- Obsidian
- Postman
- And More!
