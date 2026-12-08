---
title: "View Transitions vs. CSS Transitions"
author: chris
type: post
date: 2026-08-17 08:29:00+00:00
url: /2026/react-view-transitions-vs-old-css-habit/
redirect_from:
  - /react-view-transitions-vs-old-css-habit/
tags: [react, javascript, frontend, web development]
draft: false
---

A lot of state-change animation on the web runs on the same trick: add a class, wait for the browser to notice, and remove the class when the animation should end, either with a `transitionend` listener or, on simpler work, a `setTimeout` set to whatever duration the CSS uses. I've leaned on it for years and it works well enough, but this article shows what changes when the browser does the coordinating instead, and where `ViewTransition` in React stands today.

But the code always felt wrong to me, like being a stage manager who cues every start and end by hand while the browser sits in the front row. (Nice seat, zero help.)

Let's see how View Transitions improve on this.

> **Update (2026-12-07):** I wrote this in August, when `<ViewTransition>` was still Canary-only. React 19.3 landed on 2026-09-09 and made it stable, so I've updated the React sections below.

## CSS transitions and why it felt fragile

Here's the pattern we are going to work with:

```jsx
function Card({ children }) {
  const [open, setOpen] = useState(false);
  const [animating, setAnimating] = useState(false);

  function toggle() {
    setAnimating(true);
    setOpen((o) => !o);
  }

  return (
    <section
      className={`card ${open ? "card--open" : ""} ${animating ? "card--animating" : ""}`}
      onTransitionEnd={() => setAnimating(false)}
    >
      <button type="button" aria-expanded={open} onClick={toggle}>
        Details
      </button>
      {children}
    </section>
  );
}
```

```css
.card {
  max-height: 60px;
  overflow: hidden;
  transition: max-height 300ms ease;
}
.card--open {
  max-height: 400px;
}
```

The code above isn't wrong, but you're the one keeping three things in sync.

There's the logical `open` flag. There's a separate `animating` flag we keep so the code knows when the transition is running. And there's a CSS class name that has to match a selector in a separate file.

Miss the `onTransitionEnd` callback and the `animating` flag never resets, so the class stays on the element and anything that depends on it keeps thinking the animation is still running. One bad pattern I've seen in some code is a separate duration for the CSS and another for the JavaScript, and if you update only one of them you get a bug that's not easy to find in review.

To be fair, this toggle works fine with just the `open` flag, because the CSS does the animating on its own. The `animating` flag is the bookkeeping that shows up once other code needs to know when the animation is done.

The bigger limitation is scope, though.

CSS transitions animate properties changing on an element that already exists, so they can't animate one element being swapped for a different one, and they definitely can't animate a whole page turning into another page, because there's no shared element left for the browser to transition between.

For that gap, people reached for `react-transition-group` or `framer-motion`, which solve the mounting problem well but add a dependency and a second API on top of the CSS you already know.

## What the browser does differently

The [View Transitions API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transitions_API) skips the class-juggling by working a level up, at the whole-DOM-snapshot level instead of the single-property level, so you hand the browser a callback that updates the DOM and it takes care of the rest:

```js
function update() {
  updateTheDOMSomehow();
}

if (document.startViewTransition) {
  document.startViewTransition(update);
} else {
  update();
}
```

*If the browser doesn't support it, the update still runs, just without the animation.*

Before that callback runs, the browser takes a screenshot of the current page, and after it runs the browser takes a second one of the new state. Then it builds a small pseudo-element tree, `::view-transition-old()` and `::view-transition-new()`, and cross-fades between the two images by default, since it already has both snapshots sitting right there.

No `transitionend` listener required, because the browser owns the whole lifecycle and cleans up the pseudo-elements the moment it's done.

```mermaid
sequenceDiagram
    participant JS as Your callback
    participant Browser
    Browser->>Browser: snapshot "old" state
    JS->>Browser: mutate the DOM
    Browser->>Browser: snapshot "new" state
    Browser->>Browser: build ::view-transition-old/new
    Browser->>Browser: cross-fade (or your CSS animation)
```

*Text version of the diagram: the browser snapshots the old state, your callback changes the DOM, the browser snapshots the new state, builds the pseudo-elements, and then cross-fades between them (or runs your own CSS animation).*

You can still write real CSS if the default cross-fade comes out boring, because the pseudo-elements are just elements. Target `::view-transition-old(root)` and `::view-transition-new(root)` with your own `@keyframes` and the browser runs those instead of its default fade.

What you're not doing anymore is tracking which state you're leaving and which one you're entering, since the browser already has both.

This used to be a Chrome-only party trick, which is probably why a lot of older tutorials still treat it that way, but that is a different story that I'll let you go down a rabbit hole on your own. What matters is that [current support data](https://caniuse.com/view-transitions) puts single-document View Transitions at roughly 93% global usage, with Chrome and Edge since 111, Safari since 18, and Firefox since 144.

There's a second half to the platform API that the React docs don't cover, which is cross-document transitions. They animate across a full page navigation rather than inside a single-page app, and opting in takes one line of CSS: an `@view-transition` at-rule with `navigation: auto`, declared on both the page you're leaving and the page you're arriving at.

Two events, `pagereveal` and `pageswap`, fire on the way in and the way out, so the transition can be adjusted based on which page is which.

Support here is a step behind the single-document API, though. [Caniuse puts cross-document transitions](https://caniuse.com/cross-document-view-transitions) at roughly 90% global usage: Chrome and Edge 126+ and Safari 18.2+ ship it, while Firefox only has it partially implemented. For a blog like this one, still generated the old-fashioned multi-page way for most routes, that's the half of the API that matters most, and it's the one to feature-detect before you use it.

## React wraps it, with real constraints

React's `<ViewTransition>` is a declarative wrapper over that browser API, which is a simplification, but it's a useful one.

When I first wrote this in August 2026, `<ViewTransition>` was Canary and Experimental only, and it hadn't shipped in the stable [React 19.2 release](https://react.dev/blog/2025/10/01/react-19-2) of October 2025. That changed on 2026-09-09, when the [React 19.3 announcement](https://react.dev/blog/2026/09/09/react-19-3) called it stable, and the [component's reference page](https://react.dev/reference/react/ViewTransition) now lives under `react@19.3`.

So the "is this an experiment?" worry from the first version of this post is gone, although the component still only works in the DOM, and React Native support is listed as work in progress.

The raw browser API is imperative, since you call `startViewTransition()` yourself and hand it a DOM-mutation callback, while React flips that around: you wrap the JSX you want animated, and React decides, during a transition, which wrapped boundaries actually need one. React calls `startViewTransition` for you, and its docs say you shouldn't call it yourself alongside it, because React will interrupt any other view transition running on the page.

```jsx
import { ViewTransition } from "react";

function Card({ open, children }) {
  return (
    <ViewTransition>
      <section className={`card ${open ? "card--open" : ""}`}>{children}</section>
    </ViewTransition>
  );
}
```

*This only animates when `open` changes inside a Transition, which is the second caveat below.*

There are three caveats you need to remember:

1. `<ViewTransition>` has to be the outermost thing a component returns, not wrapped by a `<div>` or any other DOM element above it, or React can't attach the enter and exit animations correctly.
2. It only activates for state changes wrapped in `startTransition()`, `useDeferredValue()`, or a resolving `<Suspense>` boundary, so a plain `setState` call won't animate.
3. If two `<ViewTransition>` elements share the same `name`, expecting a shared-element morph between them, only one may be mounted at a time or React throws an error.

That last constraint makes sense once you remember it's tracking identity across a delete-and-insert, not just a style change. React also gives you a way to vary the animation by *why* a transition happened, not merely that one happened, through [`addTransitionType`](https://react.dev/reference/react/addTransitionType):

```jsx
<ViewTransition
  enter={{
    "navigation-forward": "slide-left",
    "navigation-back": "slide-right",
    default: "auto",
  }}
>
  <Page />
</ViewTransition>
```

```jsx
import { startTransition, addTransitionType } from "react";

startTransition(() => {
  addTransitionType("navigation-forward");
  navigate("/next");
});
```

```css
@keyframes from-right {
  from { transform: translateX(40px); opacity: 0; }
}
@keyframes from-left {
  from { transform: translateX(-40px); opacity: 0; }
}

::view-transition-new(.slide-left) {
  animation: from-right 250ms ease-out;
}
::view-transition-new(.slide-right) {
  animation: from-left 250ms ease-out;
}
```

*The type names pick the class, and the CSS gives each class its own animation, which is why the class names in the JSX have to match the selectors.*

That's the bit the raw browser API doesn't hand you for free: a forward navigation and a back navigation can now animate in opposite directions from a single component, without you threading a direction flag through props yourself.

## Building the same toggle two ways

You see the difference when you put both techniques side by side.

- The CSS version uses a class name for "open," a second class name for "animating," and an event handler to unwind that second one.
- The View Transition version has one wrapper and a trigger.

```jsx
import { ViewTransition, startTransition, useState } from "react";

function Card({ children }) {
  const [open, setOpen] = useState(false);

  function toggle() {
    startTransition(() => setOpen((o) => !o));
  }

  return (
    <ViewTransition>
      <section className={`card ${open ? "card--open" : ""}`}>
        <button type="button" aria-expanded={open} onClick={toggle}>
          Details
        </button>
        {children}
      </section>
    </ViewTransition>
  );
}
```

*The CSS keeps `.card` and `.card--open` but drops the `transition` line, so the snapshot captures the final layout instead of a half-finished CSS transition.*

In the View Transition code above, the `animating` flag is gone, because the browser's own transition object tracks when the animation finishes, so you don't have to.

Now for the part I don't want you to skip, which is motion. A slide or a morph is the kind of movement some people with vestibular disorders find unpleasant, and WCAG's [2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) (a Level AAA criterion) is about letting people turn off motion triggered by their own actions. React doesn't turn animations off for you, and its docs say so, so we still need to set up an override for users who enabled "prefer reduced motion":

```css
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}
```

*This turns off the cross-fade, the slide, and the position-and-size morph in one go, so the page just changes.*

Reduced motion doesn't have to mean no change at all, though. In my opinion a short fade is a gentler choice than a slide, so you can keep one and drop the other, as long as you test it with the OS setting both on and off (Chrome DevTools can emulate it under Rendering, so you don't have to flip the system switch).

Two more things the transition won't do for you. It animates what's on screen but it doesn't manage focus, so if the element you just replaced had focus, move it somewhere sensible yourself, and while it's running the browser is showing snapshots of the page, so keep transitions short and try them with a keyboard and a screen reader instead of taking my word for it.

What surprised me most, going through this, is how little of the *hard* part actually changed. Coordinating a shared-element morph between a list item and its detail view was always going to require matching identity across two separate renders, and that was the same with `react-transition-group`, and it's still true here.

`<ViewTransition name="...">` just names that identity explicitly, instead of you inferring it from a key prop and hoping the DOM diff cooperated. The `name` is a kind of contract to the browser: these two elements are the same thing, so animate between them accordingly.

## Pick the smallest tool that fits

There's nothing wrong with the old CSS technique. For one element changing one or two properties, it's still the least code I'd write, and I'll probably keep using that. See my [codepen](https://codepen.io/chrisbautista) for samples.

My rule of thumb is simple. If one element is changing one or two properties, reach for CSS.

It becomes more complex if the work involves more than one element, a full page swap, or shared identity between what's leaving the page and what's arriving, and that's exactly the gap the View Transitions API is made for, by working at the snapshot level instead of the property level.

React's `<ViewTransition>` makes that native capability feel at home in a component tree, which is genuinely nice, and now that it's stable in 19.3 there's much less reason to wait, as long as you remember the feature check and the reduced-motion override.

Happy coding!
