---
title: 'I Need to Study'
description: 'What I did instead of studying in finals week.'
pubDate: 2026-12-15
tags: ['web-dev', 'setup', 'personal', 'GitHub', 'domain-names', 'ci-cd']
draft: false
---

## Why am I not studying?

That's an excellent question with many valid answers: I have ADHD (not an excuse but still relevant), I studied machine learning for 9 hours today, I realllllly needed a new website.  
Whatever the reason you think it is let's move on. But why the new website? Well for starters, I hate doing web development. So somewhere in my brain it makes more sense for me to be torturing myself doing it as a consequence of me not studying.
Next up on the list of reasons? My old website was horrible. It was before I took any web development classes, and I didn't have the skill to progress my website past 1999.
And I think it's time for me to really start displaying what I'm capable of. I've put this off for a long time and I want it off of my brain.

## Building

We can start off with my stack:

- Astro
- TypeScript
- Markdown
- CSS
- GitHub Actions
- GitHub Pages

I made the decision at the start of building this website that none of what you read should be AI generated. I'm not even going to use a grammar checker. To go off of [what Mitchell Hashimoto said](https://www.youtube.com/watch?v=rF50NzSIpik&t=680s) "I refuse to use LLMs for anything that interfaces with the human language. People should talk to other people". So you'll be reading my own terrible writing.

So why GitHub Actions and Pages? They're free for me as a student. And once my student plan expires: I'll either see if it's worth it to use on the paid pro plan, host my own web server, or find another cloud provider.
What do I do with GitHub Actions? I have two workflows that check my formatting, checks it builds, and then deploys any push to main.

What's going on with Astro?

1. It's fast, always a positive.
2. Writing new posts is really easy. It's just a new markdown file, so adding a new one takes like 5 minutes
3. Mistakes are caught before it goes live. I can't ship something broken at it's core. The only real mistakes here are typos.
4. Hosting is simple. Astro's output is static files, which GitHub Pages will host for free, with nothing I need to keep running or patch. It also leaves me free to move providers without difficulty.
5. It can grow with me. If I want to add anything interactive, Astro let's me add a React, Svelte, or Vue component to just that page and keep the rest static.

Why not other options:

1. Plain HTML: Every blog post would be me copy pasting a bunch of HTML everytime I wanted to write.
2. Next.js or another React app: I don't need it to be interactive, so I'd be shipping a bunch of JavaScript for nothing.
3. Jekyll: Sure, GitHub Pages supports it natively but I don't know any Ruby, and it's slower.
4. Wix or Squarespace: It'd be easy. But this is a software engineer's website. I think not having any code would be a travesty.

## Problems

I didn't have any idea what I wanted my site to look like or how I wanted it to behave. So that took some time. I hadn't done any CI/CD work before so that took some research time. Choosing my framework also took some time.

Getting Zed configured how I wanted it was also a pain. I'm still moving over from VS Code, and I figured getting over it the first time would be more efficient than having to move over my workflow.

PowerShell is horrible, how do you make a new file on linux?

```bash
touch README.md
```

How does PowerShell do it?

```powershell
New-Item -Path 'C:\Users\Ben\Documents\' -Name 'README.md' -ItemType File
```

So building this website on Windows on my desktop took me extra time because my terminal + 'touch \<file\>' shortcuts have not been working. But we're here now.

I also made the decision to use Claude Code to build the start of this website. But I will no longer be using it to assist, since the website is how I want it and I won't be a [meat proxy](https://meatproxy.me/slang/meat-proxy).

## Conclusion

I've got more to do, but if you're reading this that's a pretty good milestone. I appreciate you taking the time to get to know me, and if you got here you have my contact info if you want to reach out. Goodnight(or good whatever the local time is)! I need to go to bed so I can get up in the morning and study.
