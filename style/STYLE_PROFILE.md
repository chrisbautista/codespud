# Style Profile — Codespud Blog (Chris Bautista)

**Genre:** Personal tech blog — how-to tutorials, "things I learned / mistakes I made" posts, tool round-ups, and the occasional personal/news note.
**Built:** 2026-06-27. **Pacing re-derived and pinned:** 2026-08-01.

> ### ⚠ PINNED CORPUS — DO NOT REFRESH FROM POSTS AFTER OCT 2022
>
> This profile is pinned to the **2014 – Nov 2022** corpus. Later posts drifted into a
> faster, more compressed cadence that Chris has explicitly rejected. A REFRESH that
> reads recent posts will re-derive that drift and undo this profile.
>
> **Canon sample list (frozen — 9 posts):**
>
> - `2014/quick-and-free-way-to-set-up-your-app-using-heroku.md` *(voice only — outlier for numbers)*
> - `2014/how-to-make-a-timer-stopwatch-using-angularjs.md`
> - `2016/experiments-ajax-test.md`
> - `2016/make-bash-prompt-work.md` *(voice only — outlier for numbers)*
> - `2019/how-to-use-custom-domains-to-github-pages.md`
> - **`2019/remote-development-setups.md` ← the pacing guide**
> - `2022/accessible-tab-container.md`
> - `2022/animated-bottom-bar.md`
> - `2022/rock-paper-scissors-lizard-spock.md`
>
> **`remote-development-setups.md` is the pacing reference for sentences and
> paragraphs only. Do NOT copy its section outline** — it runs 394 words per heading,
> which is not the target for structure.
>
> The Dec 2022 – 2023 posts are **excluded** from canon. So is the 2006–2009 era
> (different register: short news/personal posts, emoticons, link round-ups).

---

## 1. Voice in one paragraph

Chris writes like a friendly senior dev leaning over your shoulder — first person, self-deprecating, and openly still-learning. The blog is explicitly framed as a **learning journal** ("This is my learning journal"; "I learn more when creating an article than I do at studying intentionally"), so posts are honest about mistakes ("Five common Javascript mistakes **I am guilty of**", "I feel foolish whenever I commit this next error"). The tone is warm and casual, leans on direct reader address ("If you're like me…", "read on!"), parenthetical asides, and a quick sign-off at the end ("Cheers!", "Happy coding!", "Enjoy!"). Modern posts add pop-culture analogies and puns; older posts are looser and dotted with emoticons — but the same self-aware, encouraging teacher runs through all of it.

## 2. The three most distinctive fingerprints

1. **Confessional, mistake-first teaching.** He leads with his own errors and confusion rather than authority. "I am guilty of this mistake"; "It took me forever to find the issue"; "Do you see my error?"; "I am the most undisciplined person I know." The reader is a peer, not a student.
2. **The wink-and-aside in parentheses.** Asides do the joke-work and the hedging. "(Right next to 'refactor that one function' and 'actually read the WCAG guidelines.')"; "(Spoiler: it's always missing.)"; "(if only!)"; "(hehehe)". Often a punchline lands *inside* the parens.
3. **The warm sign-off.** Almost every post ends on a short, upbeat send-off, frequently under a "## Wrapping up" / "## Wrap-Up" heading: "Cheers!", "Happy coding!", "Happy coding, and happy (inclusive) building!", "Enjoy!", "Voila!", sometimes literally signed "potato".

## 3. Sentence mechanics

**Measured on the canon corpus. These numbers are the voice, not decoration.**

| Measure | Canon band | Pacing guide |
|---|---|---|
| Avg words per sentence | 9.0 – 17.0 (median 12.4) | 13.9 |
| Sentences ≥ 25 words | 4 – 11% (posts ≥700 words) | 8% |
| Subordinating connectives per 100w | 1.0 – 2.7 | **2.70 (highest in the blog)** |
| Mid-sentence breaks ÷ full stops | 0.36 – 1.33 | 0.39 |

- **Length & rhythm:** Medium-length declaratives that carry their own qualifications. A sentence is allowed to run 25–30 words when the clauses genuinely depend on each other. "This works well for a while until you need to access your development setup remotely." / "I love tabbed containers because they are very good at cleaning up the interface when you have so much content but have the same level of importance."
- **Connect with conjunctions, not commas.** This is the single most precise mechanic in the canon. `remote-development-setups.md` has the *highest* subordinate-clause density in the whole blog (2.70/100w) and the *lowest* comma-to-full-stop ratio (0.39). The long sentences are held together by `because / until / while / which / so that` — not by comma splices and not by appositive pile-ups.
- **Fragments for punch:** Rare, and they punctuate a flowing line rather than setting the default gear. "Or at least, it should be." / "No sweat." / "Well, almost." Roughly one every 200 words, never three in a row.
- **Colon-as-drumroll:** Sets up a payoff with a colon. "But here's the thing: the web is for everyone."
- **Conjunction openers:** Comfortable starting sentences with "But", "And", "So", "Then". "But I am stubborn too. So this year…"
- **Rhetorical questions to the reader:** "Do you see my error?", "Why use this you say…", "What's yours?"

## 3b. Paragraph rhythm

**The dimension where the drift was worst.** Recent posts pack more sentences per paragraph while making each one shorter — same distance, shorter stride, many more footfalls. That is what "hurried" means here.

| Measure | Canon band | Pacing guide | Drifted posts (avoid) |
|---|---|---|---|
| **One-sentence paragraphs** | **35 – 58% (median 42)** | 40% | 13 – 29% |
| Sentences per paragraph | 1.6 – 2.7 (median 2.25) | 2.67 | 2.9 – 3.5 |
| Words per paragraph | 17 – 37 (median 27) | 37 | 27 – 56 |

> The "canon band" and "pacing guide" columns above are the historical measurement of the 2014–Nov 2022 corpus and are left as measured. The *enforced* one-sentence-paragraph target was deliberately lowered to ≥18% (target 20%) on 2026-08-11 — see Manual Corrections, "One-sentence paragraph target lowered." The other two rows in this table are unchanged.

- **A paragraph is often one sentence** in the canon corpus, though the enforced target going forward is closer to one in five — see the note above.
- **Never more than three sentences in a prose paragraph.** If a paragraph has four, two of them are causally linked and should be rejoined with a connective — not left as separate footfalls.
- **Sections run ~170 words** between `##` headings (canon median). Fewer headings, more room inside each — not more content.

## 4. Punctuation & formatting tics

- **Em-dash** (`—`) for interruptions and reveals, heavily: "searching for a semicolon in a haystack"; "let's face it—they're slow". Also uses spaced hyphens the same way in older posts ("I make resolutions every year - and every year - I fall short"). **Historical fingerprint only, no longer the operative rule** — see Manual Corrections, "Em dashes cut," 2026-08-11. New drafts use periods, commas, colons, or parentheses instead.
- **Parentheses** constantly, for asides, hedges, and jokes (see fingerprint #2).
- **Inline code in backticks** for every keyword, value, attribute, function: `const`, `===`, `for...of`, `this`, `pointer-events: none`. Near-universal in technical posts.
- **Bold for the takeaway phrase**, not whole sentences — a mnemonic or rule gets bolded: "**'Key IN the value OF'**".
- **Emoji / emoticons** for warmth, used lightly: 😁 🎉 in modern posts; 🙂 😀 in 2006–2009 posts. Never more than a couple per post.
- **Exclamation points** for enthusiasm, especially in intros, CTAs, and sign-offs: "read on!", "Enjoy!", "Cheers!". Not overused mid-paragraph.
- **Blockquotes** to open and sometimes close a post with a relevant quote (e.g., a Debra Ruh quote bookending the AI accessibility post), and to cite MDN/docs verbatim.

## 5. Structure & scaffolding

**Measured on the canon.** Heading count per post: **median 3** (range 0–6). The drifted era runs a median of 8.5. Scaffolding inflation is part of the drift, not part of the voice.

- **Intro pattern:** A relatable framing or confession that is *allowed to wind*. It arrives at the topic across several sentences rather than announcing it in one. "I've got some leeway pushing Khrunus off the ground. I've always been successful using JavaScript's timing functions but since Khrunus would primarily be built-in in AngularJS…" / "I am a big Big Bang Theory fan. So is my wife. Her absolute favorite character is Sheldon Cooper." / "Tell me if this sounds familiar. You have a workstation that can not support the technology stack your project requires."
  - A "this article will show you…" line is fine, but **woven into the closing sentence of the framing paragraph**, never standing alone as a compressed one-liner: "This article will show you that with a little elbow grease, you can have your BASH prompt work for you and heck maybe have a little fun with it."
  - The paragraph often ends on an invitation before the fold — "If you're interested, read on!", "Luckily there's a number of ways you can achieve this."
- **Table of contents — a deliberate exception, added for SEO.** Zero of the nine canon posts have one, and zero use `<h2 id="…">` anchors; the convention is entirely a Dec-2022+ habit. It is nonetheless **kept on purpose** for search visibility. See *Table of contents (SEO exception)* under Manual Corrections for when and how. This is a structural affordance, not a voice change — it does not license the rest of the drift-era scaffolding.
- **No numbered section headings.** Zero in the canon. "## 1. Basic Discriminated Union" style numbering is drift-era. Name sections; don't index them.
- **Few headings, roomy sections.** Aim for **3–5 `##` headings** in a typical post, ~170 words each. Two canon posts (`heroku`, `experiments-ajax-test`) run with no headings at all and are fine. Reach for a heading when the subject genuinely turns, not to break up length.
- **Code-block → italic explanation** rhythm in code-heavy posts: a snippet, then an *italicized* gloss of what it does and when to use it.
- **Resource links as bullet lists** under each subtopic — he's generous with outbound links to docs (MDN, official docs, Vue School, etc.), often several per section.
- **Closing heading — title it for the content.** The canon varies: "## Conclusion", "## Recommendation", "## Wrapping up". Not a fixed formula. 2–4 sentence takeaway, then the send-off. (Some canon posts trail off into a references list or a demo link with no closing section at all — that remains a legitimate option.)
- **HTML comment scratchpad** at the top of drafts — he leaves his outline/brainstorm in `<!-- ... -->` (e.g., "I love CSS / I hate repeating myself / I am hoarder"). Internal, but very him.

## 6. Vocabulary & diction

- **Plain, conversational register.** Avoids academic or buzzword-dense prose. Explains jargon when he introduces it ("If you don't know what that is either, then you were me at the beginning").
- **Hedge-and-honest qualifiers:** "To be honest…", "In my opinion…", "My take is…", "I think…", "I am guilty of…".
- **Signature casual connectors:** "Let's be honest:", "Here's the thing:", "let's face it", "So that's it!", "Like so:".
- **Encouraging second person:** "Choose whichever way you want", "Feel free to…", "Check it out if you're not quite sure where to start", "go ahead".
- **Self-identifiers:** "as a programmer", "as a front-end developer", "veteran programmer, addicted gamer, clueless photographer and novice writer". The "potato" / Codespud persona.

## 7. Rhetorical devices

- **Self-deprecation as credibility.** He earns trust by admitting fault first.
- **Analogy to make the abstract concrete** — vivid similes that turn an abstract idea into something tangible ("like searching for a semicolon in a haystack", "about as helpful as a screen door on a submarine").
- **Direct address & invitation** — ends posts asking the reader to comment, share, or try it ("What's yours?", "please don't hesitate to mention it in your comments").
- **"I tried everything" narrative** — walks through a real debugging story in first person, including the dead ends, before revealing the fix (the React radio-button equality bug is a model example).

## 8. ANTI-PATTERNS — what Chris never does

- **Never writes from detached authority.** No "One must ensure…" / "It is widely regarded…". If a rule is stated, it's framed as *his* hard-won lesson.
- **Never corporate or buzzword-y.** Avoids "leverage synergies", "best-in-class", "robust solutions" as empty filler. (He'll say "robust, maintainable code" only when it's literally true of the code.)
- **Never strips a load-bearing connective.** Long, multi-clause sentences are *correct* here when the clauses depend on each other — that is the canon cadence, not a flaw. `because`, `which`, `until`, `while`, `so that` carry relationships and are never clutter. Cut dead words; never cut a hinge. (A previous version of this profile banned "long, multi-clause sentences." That rule was wrong and produced the hurried drift.)
- **Never uses assert-then-reverse more than twice a post.** "Teams treat Vitest as a foreign framework. It isn't." / "Three things move. None is scary." One instance exists in the entire canon; the drifted posts average six. Reserve it for the post's actual thesis.
- **Never writes a fragment triplet.** "Same pixels. Three alt texts. One is empty." / "Wording comes last. Classification comes first." Three consecutive short sentences appear *zero* times in the canon. This is the most audible tell of the drifted voice.
- **Never opens a section with a one-line thesis.** "Three things move." / "Start with the pain, since it's the reason to move." Canon sections ease in; they don't announce.
- **Doesn't bold whole sentences or over-format.** Bold is reserved for a single key term/mnemonic.
- **Never cold or clinical in the close.** A post without a warm sign-off would not be his.
- **Doesn't pretend to be an expert.** Frequently says "I can not say I am an expert", "I am proficient enough to earn a living", "newbie", "to be honest I got lost quite early".
- **Avoids emoji spam.** Warmth is signaled with one or two, not a string (except a celebratory "🎉🎉🎉" on a New Year post — reserved for genuinely celebratory moments).
- **Never drops a code snippet without explaining it** in plain language right after.

## 9. WRITING CHECKLIST — to sound like Chris

**Pacing first. Everything below is voice; the first three items are the cadence, and they are what breaks.**

1. **Let about one in five paragraphs be a single sentence** (≥18%, target 20% — lowered 2026-08-11, see Manual Corrections). Never more than three sentences in one prose paragraph.
2. **Protect the long end.** At least 4% of sentences run 25+ words in a post over 700 words. Join causally linked sentences with `because / until / while / which / so that` — connect with conjunctions, not commas.
3. **Take the digression.** One conversational tangent per post that doesn't advance the argument, waved at and left behind: *"But I digress… I'll let you decide on that on your own."*
4. Open with a relatable confession or framing that's allowed to wind for a few sentences. Arrive at the topic; don't announce it in a compressed one-liner.
5. Write first person. Admit your own mistakes and confusion as the teaching device.
6. Put jokes, hedges, and side-notes in parentheses. Land at least one punchline inside parens.
7. For technical posts: backtick every keyword/value; snippet → *italic* explanation; link generously to official docs in bullet lists. Cite primary sources (W3C, MDN, official docs) — this is the one habit worth keeping from the drifted era.
8. **Keep headings few — 3–5 per post, roomy sections (~170 words).** No numbered section headings (zero in the canon). Add a table of contents with anchor links **only when the post has 5+ `##` sections or runs 1,200+ words** — see the SEO exception under Manual Corrections.
9. Use one apt analogy per major point — a vivid simile that clarifies, never crowding out the substance.
10. Address the reader directly. Invite them to try it, choose for themselves, or comment.
11. Sprinkle warmth: 1–2 emoji max, the odd exclamation in intro/CTA/close.
12. Close under a heading titled for its content ("Conclusion", "Recommendation", "Wrapping up" — vary it): 2–4 sentence takeaway, then a short upbeat sign-off ("Cheers!", "Happy coding!").
13. **Run the gate before publishing:** `python3 scripts/pacing.py content/blog/<year>/<slug>.md`

## 10. Era notes

Three eras, not two. The break is **inside 2022** — Oct 2022 (`accessible-tab-container`) still paces like 2019 (44% one-sentence paragraphs, 6% long sentences); Dec 2022 onward is a different rhythm.

- **2006–2009 — personal/news era. NOT CANON.** Looser grammar and occasional typos, more emoticons (🙂😀), Filipino context (Typhoon Ondoy, local references), exclamation-heavy enthusiasm, "Voila!", sometimes signed "potato". Short tips, link round-ups, life updates (130–500 words). Different register; excluded from the pacing corpus.
- **2014 – Nov 2022 — ✅ THE CANON.** The target voice. Unhurried, clause-rich sentences; two in five paragraphs are a single sentence; sections run long and are allowed to wander. Digressions permitted and waved at. Posts 300–1,400 words.
- **Dec 2022 – 2026 — the drift. NOT CANON.** Better researched (real citations, mermaid diagrams, footnotes) but compressed: median sentence fell to 8–10 words, one-sentence paragraphs collapsed from ~42% to 13–29%, sentences per paragraph rose to 2.9–3.5. Fragment triplets and assert-then-reverse appear for the first time. **Keep the research layer from this era; leave the cadence behind.**
- **Constant across all three:** learning-journal framing, confession-first teaching, parenthetical asides, direct reader address, and the closing send-off.

---

## Manual Corrections

*(User edits below outrank the auto-analysis above and survive every refresh. Add your fixes here.)*

- Occasional self-deprecating talk. Admits mistakes but does not put himself down. Uses experience as credibility.
- Varies sentence length. **Both directions.** The short end takes care of itself; the long end is what goes missing. At least 4% of sentences in a 700+ word post must run 25 words or more.
- Close with a good title for last section instead of always using "Wrapping up" as a title.

### Pacing contract (added 2026-08-01, one-sentence-paragraph target lowered 2026-08-11)

Every draft must clear `scripts/pacing.py` before publishing. The band:

| Measure | Requirement |
|---|---|
| One-sentence paragraphs | **≥ 18%** (target 20%) |
| Sentences per paragraph | **≤ 2.7** |
| Avg words per sentence | **9.0 – 18.0** (target 13.9) |
| Sentences ≥ 25 words | **≥ 4%** (posts ≥700 words; target 8%) |
| Words per paragraph | **≤ 40** (target 37) |
| Assert-then-reverse | **≤ 2 per post** |
| Fragment triplets | **0** |

Run: `python3 scripts/pacing.py content/blog/<year>/<slug>.md`

#### One-sentence paragraph target lowered (2026-08-11)

Chris asked for a lower one-sentence-paragraph ratio after reviewing the
`drafts-folder-graveyard` post, written at roughly 20%. The floor/guide moved
from 35%/40% to 18%/20%, in both this table and `scripts/pacing.py`'s `BAND`.

**This is a standing change, not a one-off.** It does not reopen the canon's
"drifted era" band (13-29%, still avoid) — that era also ran short average
sentences (8-10 words), 2.9-3.5 sentences per paragraph, and fragment
triplets, and none of those moved. Every other pacing row, plus the
assert-then-reverse and fragment-triplet ceilings, are unchanged and still
enforced. Section 3b's canon table below (35-58%, median 42) is left as-is
because it's a measurement of the historical corpus, not the target — the
two numbers are allowed to differ now that this correction is in place.

#### Em dashes cut (2026-08-11)

Chris asked to remove em dashes from the `drafts-folder-graveyard` post ("fix the em dashes," applied via the `humanizer` skill against all 12 instances), then asked that the correction be recorded here.

**Going forward, do not use em dashes (`—`) or the spaced-double-hyphen equivalent (`--`) for interruptions or asides.** Substitute a period, comma, colon, or parentheses, whichever fits what the dash was doing in context: a period when it was joining two full sentences, a colon when it introduced an explanation, parentheses for a true aside, a comma for a tight one. This is the same substitution logic the `humanizer` skill uses.

This directly reverses the §4 fingerprint below ("Em-dash for interruptions and reveals, heavily"), which is left in place as an honest description of the 2014 – Nov 2022 corpus, not as the operative rule. Manual Corrections outrank the auto-analysis, per this section's own header. The en dash used for numeric ranges in citations (e.g. `263–292`) is unaffected; this correction is about the interruption/reveal usage, not number ranges.

### Hard rules

- **Connect with conjunctions, not commas.** When two sentences are causally linked, join them with `because / until / while / which / so that`. Do not split a relationship into two footfalls, and do not substitute a comma for the hinge.
- **The digression is licensed — but NOT required.** One per post. Conversational, allowed to wander into a natural tangent, then waved at and left behind. The canon model: *"But I digress, this is not an article to compare the benefits of IDEs in development. :) I'll let you decide on that on your own."* This is not padding. It is the slack that makes the prose sound like a person talking, and its absence is most of what reads as hurried.
- **Keep the closing.** "Wrapping up" (or a better-titled final section) + a short takeaway + the warm sign-off. Retained deliberately — this was not part of the drift.
- **Keep the research layer.** Inline citations to primary sources (W3C, MDN, official docs), mermaid diagrams, footnotes, publish dates on recency-sensitive claims. This is the one genuine gain of the Dec 2022+ era and it is orthogonal to pacing. Do not trade it away while slowing the prose down.
- **Never refresh this profile from posts after Oct 2022.** See the pinned corpus at the top.

### Table of contents (SEO exception, added 2026-08-01)

**This is a deliberate override of the canon.** No canon post has a table of contents — §5 says so and that finding stands. It is kept anyway because it earns search visibility (jump links, richer SERP presentation, better on-page structure signals). Recording it here rather than editing §5 keeps the honest finding and the deliberate choice separate.

**When to add one** — either condition:

- the post has **5+ `##` sections**, or
- the post runs **1,200+ words**.

Below both thresholds, skip it. A three-section post with a TOC looks padded, and heading inflation to justify a TOC is exactly the drift this profile exists to prevent. **Never add headings just to fill a TOC.**

**Format** — matches the existing convention on the blog:

```markdown
## Contents

1. [The mistake I kept making](#o-the-mistake)
2. [The question that fixes most alt text](#o-the-question)
3. [Describe less, decide more](#o-describe-less)

<h2 id="o-the-mistake">The mistake I kept making</h2>
```

- Headings that are TOC targets are hand-written as `<h2 id="short-slug">Text</h2>`. Markdown `##` headings do not get a stable anchor, so any section linked from the TOC must use the HTML form.
- Slugs are short and kebab-case, derived from the heading's meaning rather than its full text (`#o-the-question`, not `#the-question-that-fixes-most-alt-text`).
- TOC link text must match the heading text exactly.
- Place it after the intro paragraph, not above it — the relatable opening still comes first.
- Excluded from the closing section and any `## Contents` heading itself.

**No effect on pacing.** The gate ignores list blocks and headings; a TOC changes no metric. Verified against `remote-development-setups.md` — identical figures with and without.

### Compression is the enemy, not verbosity

The drift did not come from bad writing rules. It came from a *compression pass* applied to good prose. Orwell's "if it is possible to cut a word out, always cut it out" is a **word-level** rule — it targets padding, stock phrases and evasion. Pointed at a clause it destroys the cadence: `"X, because Y"` becomes `"X. Y."`, two words saved and one hinge gone. Cut dead words. Never cut a hinge.