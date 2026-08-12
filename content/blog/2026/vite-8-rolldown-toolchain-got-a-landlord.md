---
title: The Toolchain That Would Fix My Build Just Got a Landlord
author: chris
type: post
date: 2026-08-01 08:29:00+00:00
url: /2026/vite-8-rolldown-toolchain-got-a-landlord/
redirect_from:
  - /vite-8-rolldown-toolchain-got-a-landlord/
featured_image: "/blog/keyring-one-owner-hero.png"
featured_image_attribution: "New management holds the keys to toolchain I want"
tags: [tooling, javascript, web development]
draft: true
---

Our monolith still builds with gulp.

I want to be precise about that, because it sounds worse than it is. The final production build is a gulp pipeline, and Rolldown sits inside it doing the real bundling.

So: a Rust bundler that hit 1.0 this year, conducted by a task runner I first picked up in 2014.

It works. It ships.

The bundler is not the slow part anymore, which was the annoying discovery, because the orchestration around it is what I now wait on.

Dev is a separate story. Each package brings its own Vite config, and those configs have drifted the way configs always drift when nobody is watching them.

Only parts of the codebase can actually be developed that way.

For everything else I lean on my IDE. Linting lives in a preferences pane, and the tests get run from there too.

None of that lives in the repo, so none of it runs in CI, and none of it is discoverable by a new hire.

What I'm describing is a build with no single config and no single owner, which is exactly why I paid such close attention when the JavaScript ecosystem spent 2026 assembling the toolchain that would fix it.

And then, in June, a CDN bought that toolchain.

## What changed under the build while I wasn't looking

Vite ran two bundlers for its entire life. esbuild handled the fast dev-time work, while Rollup handled the production build.

That split bought Vite years of progress, but it also meant two transformation pipelines, two plugin systems, and a steadily growing layer of glue holding the two in sync.

Which is a tidier version of my own problem, if I'm honest. The difference is that theirs was a deliberate trade-off.

[Vite 8](https://vite.dev/blog/announcing-vite8) shipped on 12 March 2026. It collapsed both bundlers into [Rolldown](https://rolldown.rs/), a Rust bundler that keeps Rollup's plugin API while running 10–30x faster than Rollup.

[Rolldown then reached 1.0 on 7 May 2026](https://voidzero.dev/posts/announcing-rolldown-1-0). The `^1.0.0` API is locked now, so option names, types and plugin hook signatures stay backward-compatible.

Nobody had to opt in. The change arrived as a major version, which is exactly how a change like that should arrive.

If you upgraded to Vite 8, your bundler changed. That's the whole story.

The [build numbers from the preview and beta periods](https://vite.dev/blog/announcing-vite8) are the kind that make a manager lean forward. Linear went from 46s to 6s, while Beehiiv cut 64%, Ramp cut 57%, and Mercedes-Benz.io reported up to 38%.

All of those numbers come from the vendor reporting on its own work, and nobody independent has checked them.

```mermaid
timeline
    title Two years of quietly replacing Vite's bundler
    Apr 2024 : Rolldown 0.10.1, first public release
    May 2025 : rolldown-vite preview package
    Dec 2025 : Vite 8 beta ships with Rolldown
    Jan 2026 : Rolldown 1.0 RC locks the API
    Mar 2026 : Vite 8 stable, Rolldown for every user
    May 2026 : Rolldown 1.0 stable
    Jun 2026 : VoidZero joins Cloudflare
    Jul 2026 : Vite+ beta
```

*Two years from a preview package nobody was obliged to try, to the default bundler underneath a tool downloaded 65 million times a week as of March 2026.*

The migration path is gentler than that headline suggests.

Vite 8 ships a compatibility layer that auto-converts existing `esbuild` and `rollupOptions` config into the Rolldown and Oxc equivalents, so many projects upgrade without touching a config file.

For a large repo the team recommends two steps instead of one. Move to the `rolldown-vite` package while you're still on Vite 7, then take Vite 8 separately.

I like that advice a lot, because it splits "the bundler changed" from "everything else changed" and hands you one variable at a time.

It was not free, either. Vite 8 installs about 15 MB heavier than Vite 7, with roughly 10 MB of that being lightningcss promoted to a normal dependency and about 5 MB the Rolldown binary. Fifteen megabytes is nothing on a laptop and something on a cold CI runner.

They put that regression in the announcement rather than letting somebody discover it in CI. That's worth something.

## The toolchain I actually want

The speed story is the part everyone repeated, and it is only about half of what happened this year. Underneath Rolldown sits [Oxc](https://oxc.rs/), a JavaScript language toolchain written in Rust.

Oxc supplies the parser, the resolver, the transforms and the minifier, and the same foundation carries [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) and [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html). [Evan You puts Oxlint](https://voidzero.dev/posts/voidzero-cloudflare) at 50–100x faster than ESLint on large projects, with Oxfmt around 30x faster than Prettier.

Then in July they stacked one more layer on top.

[Vite+ went to beta on 2 July 2026](https://voidzero.dev/posts/announcing-vite-plus-beta). It puts Vite, Vitest, Rolldown, tsdown, Oxlint and Oxfmt behind a single `vp` command, with a monorepo-aware task runner attached.

```bash
vp dev     # dev server, Vite 8
vp check   # format with Oxfmt, lint with Oxlint, type check — one pass
vp test    # unit tests, Vitest
vp build   # production build
vp run     # any task, monorepo-aware, with caching
```

*`vp check` is precisely the command I don't have. Its absence is the reason my linting currently lives in an IDE preferences pane instead of in the repository.*

Read my complaints back and they map onto that list almost line for line. Config sprawl across packages is what a shared toolchain layer exists to solve, while an orchestration layer that has become the bottleneck is what a caching task runner exists to solve.

The pitch is aimed straight at me. I noticed that, and I want it anyway.

But I digress — this is not the post where I finally litigate whether gulp deserved better. I have opinions about streams and I'll keep them to myself. 🙂

Rolldown also hands back some chunking control I used to have to buy with plugins.

```ts
// vite.config.ts
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'vendor', test: /node_modules/ }],
        },
      },
    },
  },
})
```

*Webpack-style chunk rules, declared in the Vite config instead of assembled out of a plugin and a prayer. Framer used the same granular splitting to cut their chunk count by 67%.*

That matters more than it sounds for a monolith. I could not tell you what our chunk boundaries look like, which is its own confession, and probably the reason to go and look.

## What shipped while I was arguing with myself

Bundled dev mode is the one aimed at repos like mine, and it has already landed. [Vite 8.1](https://vite.dev/blog/announcing-vite8-1) shipped it experimentally in June, under the name it used to have — full bundle mode.

It bundles the app during development the way it does for production. The Linear team reported cold starts up to 3x faster, full reloads around 40% faster, and 10x fewer network requests.

You turn it on with `experimental.bundledDev: true`, which makes it cheap to try on a branch.

There's also a smaller Vite 8 feature I did not expect to care about. `server.forwardConsole` pipes browser console logs and errors into the terminal, and it activates automatically when a coding agent is detected.

Little details like that tell you who the tooling is being designed for now.

## And then June happened

On 4 June 2026, Evan You announced that [VoidZero is joining Cloudflare](https://voidzero.dev/posts/voidzero-cloudflare). The post is unusually candid about why.

VoidZero had shipped Vite, Vitest, Rolldown, Oxc, Oxlint, Oxfmt and Vite+, and by June, Vite alone was passing 100 million downloads a week.

And they still had not solved monetization. That's a remarkable sentence to read from the most widely used tooling team in the ecosystem.

They tried a mixed license for Vite+, decided it "didn't feel right", and open-sourced the whole thing under MIT instead. Then they started building a deployment platform called Void, which split an already short-handed team across two disciplines with very little in common.

Read in order, it's a funding story, not a strategy story.

Evan's one condition for joining anyone was a full commitment to the open-source projects, and he says [Cloudflare agreed](https://blog.cloudflare.com/voidzero-joins-cloudflare/). I think that promise is sincere.

Sincerity is not a governance model, though, and the people making the promise today are not the people running the company in four years.

One line in Evan's post stuck with me more than any of the licensing detail. More of the tools' usage now comes from AI agents, and Cloudflare is positioning itself as the cloud for agents.

That's a real strategic fit. I can see it clearly.

It is also a direction being set for my build tool by a business I do not work for.

## Why one owner makes me twitchy

Every announcement above talks about unifying things. Not one of them says consolidation. Stack the pieces up, though, and the shape gets clearer than any single one of them makes it look.

```mermaid
graph TD
    A["Oxc — parser, resolver, transforms, minifier"] --> B["Rolldown — bundler"]
    A --> C["Oxlint — linter"]
    A --> D["Oxfmt — formatter"]
    B --> E["Vite 8 — build tool"]
    B --> F["tsdown — library builds"]
    E --> G["Vitest — test runner"]
    E --> H["Vite+ — one CLI over all of it"]
    C --> H
    D --> H
    F --> H
    G --> H
```

*Every box in that diagram is maintained by the same team, and everything above the first box is standing on it.*

A parser bug in Oxc is not just a parser bug. It's potentially a bundler bug, a linter bug and a formatter bug arriving in the same week, because those three tools no longer disagree about anything — and not disagreeing was the entire point of unifying them.

Disagreement between tools is expensive. It's also a form of redundancy, and I don't think we priced that redundancy before we traded it away.

The incentive question bothers me more than the technical one.

An infrastructure company now employs the people who decide how your app gets chunked, and it sells the network those chunks are served from.

Nothing about that is sinister. The money used to come from investors betting on tooling. Now it comes from a company that sells delivery.

Here's the honest other side, and it is stronger than my discomfort.

Vite, Vitest, Rolldown, Oxc and Vite+ are all MIT-licensed. Rolldown 1.0 credits roughly 200 contributors, and a fork is legally available to anybody who needs one on a bad Tuesday.

Forking a Rust toolchain is not a weekend project. But the right exists, and rights that exist do get used once the alternative becomes painful enough.

The funding problem was real, too. It stayed unsolved for three years, and it isn't solved by me writing a wistful post about how nice independence used to be.

The alternatives haven't gone anywhere either. This is not a one-vendor world, and it would be lazy of me to write it up as one.

esbuild and Rollup still exist and still work, particularly for CLIs, services and library builds.

[Turbopack](https://nextjs.org/docs/app/api-reference/turbopack) is the default bundler in Next.js 16, though it's Next.js infrastructure rather than something you drop into an arbitrary repo.

[Rspack](https://rspack.rs/) remains the pragmatic landing spot for a webpack config you can't afford to rewrite, and ByteDance has assembled its own full Rust stack around it — bundler, build tool, test runner and linter, concentrated under one owner as well.

So the ecosystem is concentrated, not captured.

Concentration is just the condition that makes capture cheap later, which is why I'd rather say this out loud now, while everybody is still delighted about their build times.

## Where that leaves my gulpfile

I'm not ripping gulp out this quarter. Vite+ is beta software with a 1.0 on the roadmap, and a load-bearing monolith is a poor place to hunt for its remaining edges.

What I'm doing instead is smaller and duller. It starts with the part that's my own fault.

First, make the per-package Vite configs agree with each other, because config sprawl is my mess and no vendor is going to turn up and tidy it for me.

Then pull in Oxlint and Oxfmt on their own, since they run standalone. That alone would drag linting out of my IDE preferences and into the repo where CI can finally see it.

Only after that would I look at whether one CLI over the whole thing is worth the coupling it brings with it. That's a decision for next year's me.

Adopt the pieces, delay the platform, and write the exit path down somewhere a future maintainer will actually find it.

That's where I've landed. Take the tools, stay awake about the ownership.

If you've already moved a large monolith onto Vite 8 or Vite+, I'd love to hear where it hurt, because the migration stories are always more useful than the announcements.

Happy building! 🎉

## References

- [Vite 8.0 is out!](https://vite.dev/blog/announcing-vite8) — Vite team, 12 March 2026. Rolldown as the single bundler, the 10–30x figure, real-world build times, the compatibility layer, install size, console forwarding.
- [Vite 8.1 is out!](https://vite.dev/blog/announcing-vite8-1) — Vite team, 23 June 2026. Experimental bundled dev mode (formerly full bundle mode) and Linear's reported numbers for it.
- [Announcing Rolldown 1.0](https://voidzero.dev/posts/announcing-rolldown-1-0) — VoidZero, 7 May 2026. API lock, the full release timeline, chunk splitting, Framer's 67% chunk reduction, contributor count.
- [VoidZero is Joining Cloudflare](https://voidzero.dev/posts/voidzero-cloudflare) — Evan You, 4 June 2026. Monetisation, the Void platform, Oxlint and Oxfmt speed claims, the agents rationale, 100M weekly downloads.
- [VoidZero is joining Cloudflare](https://blog.cloudflare.com/voidzero-joins-cloudflare/) — Cloudflare, 4 June 2026. Cloudflare's side of the same announcement.
- [Announcing Vite+ Beta](https://voidzero.dev/posts/announcing-vite-plus-beta) — VoidZero, 2 July 2026. The `vp` commands, the task runner, adoption numbers, the road to 1.0.
- [Turbopack](https://nextjs.org/docs/app/api-reference/turbopack) — Next.js docs, updated 31 May 2026. Default bundler from Next.js 16, plus the known webpack gaps.
- [Rspack](https://rspack.rs/) — ByteDance. The webpack-compatible Rust bundler, and the Rstack toolchain built around it.
- [esbuild FAQ](https://esbuild.github.io/faq/) — Evan Wallace. The original native-bundler argument, still the clearest explanation of why any of this is fast.
