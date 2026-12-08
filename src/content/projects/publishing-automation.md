---
title: Publishing Automation
summary: One video in, posts on eight platforms out
icon: ripple
tagline: AI writes the captions in the creator's own voice, and the posts go out on schedule on eight platforms.
year: 2026
status: live
role: Solo developer
featured: true
order: 2
accent: '#f2b64f'
private: true
skills: [Python, FastAPI, React, TypeScript, SQLite, LLMs, Claude API, OpenAI API, Whisper, Prompt Engineering, ffmpeg, OpenCV, REST APIs, Scheduling, Automation, Human-in-the-loop, PWA, VPS Deployment]
gallery:
  - type: embed
    src: /media/reach/stageshow/embed.html?demo=captions&frame=browser
    poster: /media/reach/stageshow/posters/captions-dark.webp
    posterLight: /media/reach/stageshow/posters/captions-light.webp
    frame: browser
    aspect: 1.991
    alt: Animated demo. On the Captions page, AI writes two captions for a new video in the creator's voice, each with its hook marked. One is picked, approved, and sent to the Queue for five platforms.
    caption: AI writes captions in his voice, he picks one
  - type: embed
    src: /media/reach/stageshow/embed.html?demo=batch&frame=browser
    poster: /media/reach/stageshow/posters/batch-dark.webp
    posterLight: /media/reach/stageshow/posters/batch-light.webp
    frame: browser
    aspect: 1.991
    alt: Animated demo. Six approved drafts are ticked in the Queue and scheduled in one click. On the Schedule's week view, every day from today to Sunday fills with posts on X, TikTok and Instagram.
    caption: A week of posts in one click
  - type: embed
    src: /media/reach/stageshow/embed.html?demo=library&frame=browser
    poster: /media/reach/stageshow/posters/library-dark.webp
    posterLight: /media/reach/stageshow/posters/library-light.webp
    frame: browser
    aspect: 1.991
    alt: Animated demo. A new video lands in the Library and the AI gives it topic labels and a clean title. Picking the habits topic leaves only those videos, and searching for phone shows the two that say it, with the line where it was said.
    caption: Every video labelled by topic, and easy to find
  - type: embed
    src: /media/reach/stageshow/embed.html?demo=hooks&frame=browser
    poster: /media/reach/stageshow/posters/hooks-dark.webp
    posterLight: /media/reach/stageshow/posters/hooks-light.webp
    frame: browser
    aspect: 1.991
    alt: Animated demo. On the Hooks and CTAs page, the AI reads a video and offers three hooks for its first seconds. A better one is picked and given the TikTok look, a call to action is ticked for the last seconds, and the video is made.
    caption: Hooks that stop the scroll, and a call to action at the end
  - type: embed
    src: /media/reach/stageshow/embed.html?demo=carousel&frame=browser
    poster: /media/reach/stageshow/posters/carousel-dark.webp
    posterLight: /media/reach/stageshow/posters/carousel-light.webp
    frame: browser
    aspect: 1.991
    alt: Animated demo. From a video in the Library, the AI writes a five-slide carousel in the creator's voice. The editor steps through the cover, the points and the call to action, and the carousel is added to the Queue for X, TikTok and Instagram.
    caption: A carousel from every video
  - type: embed
    src: /media/reach/stageshow/embed.html?demo=by-hand&frame=phone
    poster: /media/reach/stageshow/posters/by-hand-dark.webp
    posterLight: /media/reach/stageshow/posters/by-hand-light.webp
    frame: none
    aspect: 0.4756
    alt: Animated demo on a phone. An alert says a LinkedIn post is due. Tapping it opens Reach on that post, the caption is copied, and Mark posted clears it.
    caption: No API? A phone alert, then copy and post
  - type: image
    src: /media/reach/connects-dark.webp
    srcLight: /media/reach/connects-light.webp
    frame: none
    alt: "What Reach connects to, left to right: his videos come in by upload or from Google Drive, Reach turns speech into text, writes captions in his voice, adds hooks and calls to action, makes carousels, labels videos by topic and books the posts, and posts go out to eight networks. Underneath, AI models write the drafts and AI agents can add hooks but can't post."
    caption: What it connects to
workflow:
  - title: Upload
    icon: upload
    description: A video comes in by upload or from Google Drive.
  - title: Draft
    icon: sparkles
    description: AI transcribes it and drafts captions in the creator's voice.
  - title: Approve
    icon: circle-check
    description: Pick a caption and a time. Nothing posts until it's approved.
  - title: Publish
    icon: send
    description: Posts go out on schedule. No API? A phone alert says it's time to post.
  - title: Track
    icon: chart-column
    description: Every post is logged with its link, so gaps are easy to spot.
highlights:
  - Posts to X, TikTok, Instagram, Threads, YouTube, LinkedIn, Facebook and Snapchat
  - The AI learns the creator's voice from their videos and the captions they pick
  - Works with Claude, ChatGPT, Grok or any OpenAI-compatible model
  - Outside AI agents get their own key, limited to one part of the app
  - Runs as one service on one server, with tests on every push
---

I built it for my own use on a specific project, but with the goal to make it work for any project. My friend had a lot of video content that he wasn't using on other social media platforms. So I thought I would help him with it, and I saw that I could build an efficient system with AI to automate everything.

The annoying part would have been posting everything by hand on each platform, picking captions and tagging content. Now the creator only picks a caption and a time. **AI writes the captions** in his own voice, and the posts go out on **eight platforms** on schedule. Where a platform has no API, a phone alert arrives with the text ready to paste. It's in use right now.

The backend is **FastAPI** with SQLite, and the dashboard is **React**. It works on a phone too.
