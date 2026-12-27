---
status: "published"
title: "If Anyone Can Make a Game, What Is a Game Studio Worth?"
date: "2026-12-27"
excerpt: "As the cost of building games falls, the ability to decide what is worth building becomes increasingly valuable."
featured: true
featured_order: 1
image: "https://alexandrerobin.fr/assets/posts/a787b17df526da0039cb8be6f6792d4468ff83c1dd76d091fade51a5fba243df.jpg"
---

# If Anyone Can Make a Game, What Is a Game Studio Worth?

![alexandre-juca-rL61zw9ZBwI-unsplash.jpg](https://alexandrerobin.fr/assets/posts/a787b17df526da0039cb8be6f6792d4468ff83c1dd76d091fade51a5fba243df.jpg)

# If Anyone Can Make a Game, What Is a Game Studio Worth?

Imagine you’re a kid again. You spend your chore money on rocket parts, build a rocket and watch it wobble off the launchpad. Should you have bought better fins?

That’s the appeal of [*Basement to the Sky*](https://orange3000k.itch.io/basement-to-the-sky) in a nutshell. It’s also about as much as I’d need to describe it to an AI coding tool.

How little it takes to get started makes me nervous about my job.

After playing the demo, streamer xQc [tried to build his own version on stream](https://www.pcgamer.com/software/ai/xqc-streams-himself-cloning-someone-elses-game-with-ai-demonstrating-why-some-indies-no-longer-release-demos/). As *PC Gamer* reported, he hadn’t released a competing game. But put yourself in the developer’s shoes. You put a demo out because you need people to see what’s special about your game. Now you’re wondering how much of it you can afford to show.

One detail I keep coming back to: the original demo’s itch.io page lists AI assistance for sound. So where would you draw the line? For me, there’s a world of difference between using a tool to finish your own game and using someone else’s demo as a design brief.

## What the Steam numbers actually tell us

My feed is full of people showing off browser games they’ve built by describing what they want to an AI and asking it to fix whatever breaks. That’s the appeal of vibe coding. It’s also a pretty effective way to make me think everyone on Earth is about to ship a game.

In 2015, Steam saw 2,820 new games. By late December 2026, the count for the year had reached 35,554. At that pace, Steam now gets roughly as many new games in a month as it did in the whole of 2015.

```claudian-widget title="New games released on Steam each year, 2015–2026" libs="chartjs"
<div data-kpi="Annual game releases on Steam" data-note="2015 to 2026 · 2026 is a partial year">2,820 → 35,554</div>
<canvas data-chart="line" data-labels="2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026" data-values="2820,4645,6922,8859,8055,9622,11194,12220,13990,18395,21134,35554" aria-label="Annual Steam game releases from 2015 through late December 2026"></canvas>
```

*Source: [SteamDB](https://steamdb.info/stats/releases/). Annual releases, not cumulative totals. The 2026 figure is a late-December snapshot.*

What stands out to me is how crowded Steam already was before vibe coding took off. Annual releases had more than quadrupled by 2022. The jump from 2025 to 2026 is striking, but the chart can’t tell us how much of it came from AI.

I went looking for evidence that hardly anyone sticks with vibe-coded games. I couldn’t find reliable figures to back that up. Even identifying those games is tricky. [Valve’s disclosure rules](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) focus on content players encounter, such as art, sound and dialogue. A disclosure about sound tells us nothing about who wrote the code.

In [Amir Satvat’s analysis of Steam releases](https://gamesbeat.com/a-scorecard-on-ai-disclosures-on-steam-for-gen-ai-disclosed-usage-vs-no-ai-amir-satvat/), games released in the second half of 2026 without an AI disclosure were 3.6 times as likely to reach 500 reviews as those with one.

That tells us something about how many games attracted attention. It doesn’t tell us why, or whether the people who tried them came back. That second question is the one I’d want my studio to answer.

## We had three months. We had something playable in days.

For the past four weeks, I’ve been working on a prototype of my own. The original plan called for a team of four and three months to build it. We couldn’t get the team together, so we started leaning heavily on Claude to move things along.

Within days, we had a prototype that I found more convincing than anything I’d expected us to have after three months with the full team.

What surprised me most was how quickly our conversations changed. We could already play the thing. Instead of trying to imagine how a design decision would feel, we could try it, change it and play again.

Take the rocket game as an example. Say your rocket tips over on the launchpad. You laugh, move the fins and try again. Same result. Is the physics model off? Is it too hard to tell why you failed? Or is the real problem that you have to do another ten minutes of chores before you can afford to test your next idea?

Those are the kinds of questions we got to ask weeks earlier than I’d expected, while we still had plenty of time to try different answers.

Four weeks in, I’m convinced there’s a game worth making here. I’m also staring at the gap between what we have today and a live service I’d be proud to ship and keep running. It’s enormous.

## Who’s running the game six months later?

[Ashton Kutcher recently made a case for the survival of SaaS](https://dealroom.co/news/x-2135547173458911373-why-saas-doesnt-die-self-built-ai-apps-stay-static-and-lack-collective-i/) that got me thinking about games. Say your company builds its own version of a subscription tool over a weekend. Who’s going to keep improving it? And how will your team learn from the problems that thousands of other customers are solving with the commercial version?

I wouldn’t take the analogy too far. I’m quite happy to pay for a brilliant four-hour game and never play it again. But if you’re asking me to come back every weekend, I want to know what you’ve learned since last Friday.

That’s where live operations come in. Imagine we’ve added a weekly altitude contest to our rocket game. The first weekend looks fantastic. More people play, and they launch twice as many rockets as usual. By week three, hardly any newcomers enter.

We look at the leaderboards, watch a few replays and talk to players. It turns out the same expensive engine powers every winning rocket. We thought we’d created a design challenge. We’d actually created a contest to see who could spend the most time doing chores.

Do we weaken the engine that our most dedicated players spent weeks earning? I’d try a second competition with a fixed budget first. Then I’d check how many first-time entrants came back the following weekend and whether we’d split a small community across two half-empty contests.

That’s the work I’d want a studio to be good at. Someone has to spot the problem behind those encouraging launch numbers, make a call that might upset loyal players and stick around to find out whether it worked.

## Does that give big studios an edge?

[Unity’s Lobby and Relay](https://docs.unity.com/en-us/mps-sdk/advanced-config/relay-vs-lobby) already let small teams get people playing together without running dedicated game servers. But if Friday’s update wipes out a month of progress for some players, who can identify the affected accounts, restore the right saves and tell everyone else whether it’s safe to log in?

I’d bet on a team that’s handled that kind of incident before. A big publisher might have that team on hand. A small studio might notice the problem first because the people who designed the contest are in Discord talking to the players.

For me, that’s what a studio is worth six months in. You can copy the rules of our rocket contest in an afternoon. You’d have a harder time figuring out why we run two of them.

What worries me most is that developers might respond to faster copying by showing less of their work. The moment you’re most afraid to share a prototype may be exactly when watching a stranger play it would teach you the most.

Four weeks ago, I thought we’d need three months to find out whether our idea was worth pursuing. Now I’d like to spend the rest of that time watching people play. When the first session ends, what would make them want a second one?
