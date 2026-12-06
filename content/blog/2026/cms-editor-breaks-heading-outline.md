---
title: "Your CMS Editor Makes the Wrong Heading Level Easy to Pick"
author: chris
type: post
date: 2026-12-05 12:06:00+00:00
url: /2026/cms-editor-breaks-heading-outline/
redirect_from:
  - /cms-editor-breaks-heading-outline/
tags: [accessibility, cms, web development]
draft: false
---

Years ago, back when I was newer to accessibility, I wrote my first long page inside a rich-text editor. I picked every heading level by looking at the dropdown preview and choosing whichever one looked about right.

Heading 2 was too big, so I tried Heading 4, and it looked great.

That was the only test I ran, and nothing on screen complained. The people who would notice aren't reading the screen the way I was.

I know better now, but I still see editors that invite the same mistake. This post covers what that dropdown does to anyone who navigates by outline, and what to do about it.

## The page you see and the page they hear

Sighted readers scan a page by shape. Big text and white space guide them, so the visual size of a heading does real work.

Screen reader users scan too, but they do it with a list.

In the [WebAIM Screen Reader User Survey #10](https://webaim.org/projects/screenreadersurvey10/) (run December 2023 to January 2024, 1,539 responses), **71.6%** of respondents navigate by headings first on a long page. That's well ahead of find at 13.6% and reading straight through at 6.4%.

Among advanced users the number climbs to 78%, against 47% for beginners. It's a self-selected sample, so I read it as a strong signal, not a census.

For many of them the heading list is the nearest thing to a glance. Whatever I picked in that dropdown became their table of contents.

Picture a book where the typesetter built the table of contents by sorting lines on font size instead of chapter order.

"Chapter 3" would show up under a subsection of Chapter 1 because someone liked the smaller text (and you'd be very confused about where you were).

```mermaid
flowchart TD
    A["H1: Pricing guide"] --> B["H2: Plans"]
    B --> C["H4: Free plan<br/>(picked for size)"]
    B --> D["H4: Pro plan<br/>(picked for size)"]
    A --> E["H2: Support"]
    E --> F["H3: Contact us"]
    C -. "no H3 between H2 and H4" .-> G["Outline says: something is missing here"]
```

*The same page, read as an outline: the H4s skip a level that never existed, so someone jumping through headings hears a level that doesn't fit. In text form, it's an H1, an H2 "Plans" holding two H4s, and an H2 "Support" holding an H3.*

The [W3C's page structure tutorial](https://www.w3.org/WAI/tutorials/page-structure/headings/) is plain about this, saying that "skipping heading ranks can be confusing and should be avoided where possible."

## Best practice, failure, and the mistake underneath both

Back then I assumed all of this was a fuzzy best practice. In part it is, because a skipped level on its own is a best-practice problem and not a WCAG failure. The real failure I only found later in [WCAG Technique F43](https://www.w3.org/WAI/WCAG22/Techniques/failures/F43.html).

It describes structural markup used "to achieve a presentational effect, but indicates relationships that do not exist in the content."

Its first example is an `h4` holding a street address that needed to be big and bold. Its second uses an `h3` and an `h4` only to style author names and a date.

My Heading 4 was a close cousin of those, because I used a heading to get a look and the markup claimed a hierarchy the content never had. The technique says content can still pass if an equivalent alternative exists, so it's a test, not an automatic verdict.

So the skipped level is the symptom, because F43 is about the cause, which is choosing a heading for how it looks.

The opposite mistake is just as real. Style a `<p>` to look like a heading and a screen reader user gets no heading at all, which is [Failure F2](https://www.w3.org/WAI/WCAG22/Techniques/failures/F2.html).

Rian Rietveld's [heading guide on The A11Y Project](https://www.a11yproject.com/posts/how-to-accessible-heading-structure/) also lists empty headings, which she calls usually a CMS glitch.

Her rule is the one that stuck with me:

> "Do not choose a heading by its size, but by its level in the context of the content."

The [W3C's content author curriculum](https://www.w3.org/WAI/curricula/content-author-modules/structure) says the same to writers. Instructors are to explain that "changing the font size alone does not produce an accessible heading."

The efficient path is to "rely on the tool's built-in functionality and then change the style later."

But I digress, because there's a whole separate argument about how many `h1` elements a page should have, and it matters since everything else hangs from it. I'll let you decide on that one on your own.

## Why the dropdown invites it

None of my sources studied the editor's toolbar itself. What follows is my own observation, not a cited finding.

Most heading dropdowns I've used show each option rendered in its own size. That turns a question about structure ("where does this sit in the outline?") into a question about taste ("which one looks right?").

None of the menus I've used tell you what comes before the heading you're about to insert. I'd want an editor to show that context (a little "you are under H2: Plans" label would have saved me a lot of second-guessing).

Who owns the fix matters, because most authors can't change the theme or the editor. If that's you, ask the people who can, and don't work around it with a smaller heading level.

If you build or theme editors, there are three changes I would try first:

1. Separate the look from the level in your CSS, so an `h2` can be small without anyone reaching for an `h4`.
2. Warn on a skipped level at the moment of insertion instead of leaving it for an audit.
3. Run axe-core's `heading-order` rule in your pipeline, so a skip is caught before publishing.

For the second one, here's a console check I use on live pages:

```js
const headings = [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")];
const level = (h) => Number(h.tagName[1]);

if (!headings.length || level(headings[0]) !== 1) {
  console.warn("The first heading is not an h1");
}

headings.forEach((h, i) => {
  if (i > 0 && level(h) - level(headings[i - 1]) > 1) {
    console.warn("Skipped a level before:", h.textContent);
  }
});
```

*It warns when the first heading isn't an `h1` (fine on some pages, but worth a look) and when a level jumps down by more than one, like an H2 followed by an H4. It's a smoke test, not an audit, and it can't tell you whether the heading text is any good.*

For content authors, who often can't touch the stylesheet, the habit is smaller. Choose the level by where the heading sits in the outline. If it looks wrong, tell whoever owns the theme, because the look is theirs to fix.

A short review checklist helps too. Does each heading sit one level under its parent, does its text say what follows, and is it a real heading and not bold text?

## Outline first, looks second

The dropdown makes the wrong choice feel natural, because it shows you a picture while the screen reader reads out a table of contents.

If I could hand my younger self one rule, it would be to pick the number from the outline and let CSS worry about the look. That costs about ten seconds per heading and saves someone from a book sorted by font size.

I'd also tell him to listen to the page once with a real screen reader, because a heading list read aloud tells you things a green audit score won't. In NVDA the `H` key jumps between headings, and in VoiceOver you can open the rotor and choose Headings.

Have you caught an editor doing this, or been guilty of it yourself like I was? I'd honestly like to hear about it.

Happy (inclusive) building! 🙂
