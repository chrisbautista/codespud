---
title: The Model You Choose Decides What Gets Built
author: chris
type: post
date: 2026-09-01 08:29:00+00:00
url: /2026/model-you-choose-decides-what-gets-built/
redirect_from:
  - /model-you-choose-decides-what-gets-built/
tags: [accessibility, web development]
draft: false
---

A standard computer mouse assumes something about you before you've touched it. It assumes a right hand of roughly average length, one that rests its palm on a raised hump and curls three fingers around a ridge.

Most people never notice the assumption, because most hands happen to fit it.

The ones who don't fit tend to find out through an aching wrist.

There are two common explanations for whose problem that mismatch is. The [IAAP CPACC Body of Knowledge (PDF)](https://www.accessibilityassociation.org/sfsites/c/resource/CPACCBoK) lists seven models of disability, but two carry most of the practical weight in software: the medical model and the social model.

Get the difference right, and it changes what you build. Get it wrong, and you end up "solving" the mouse by handing someone a wrist brace.

The interesting part is the moment the two models diverge, because that's where they start producing different objects.

## Two stories about the same mouse

Under the medical model, a disability is a deviation located inside a person. The fix is to change the person until they match an unchanged environment.

Applied to the mouse, that means physical therapy for the wrist, a change in typing posture, maybe a doctor's note recommending shorter sessions. The mouse itself never enters the conversation.

It was built correctly. The hand using it was the variable that needed adjusting.

Under the social model, the disability lives in the mismatch between the hand and an object designed around a narrower range of hands than actually exist.

Kat Holmes, who was Microsoft's Principal Director of Inclusive Design from 2014 to 2017, calls this a mismatch rather than a deficit. Her examples include a mouse that works poorly for left-handed people, and a payment system that assumes 20/20 vision and English literacy.

Her argument in [*Mismatch: How Inclusion Shapes Design*](https://mitpress.mit.edu/9780262539487/mismatch/) is that designing with the people an object excludes, rather than for them, tends to produce solutions that benefit everyone.

The social model didn't start in a design studio, either. It traces back to the Union of the Physically Impaired Against Segregation, whose 1976 *Fundamental Principles of Disability* argued that "it is society which disables physically impaired people."

The sociologist Mike Oliver coined the phrase "social model of disability" in 1983, in his own [account of its origins](https://disability-studies.leeds.ac.uk/wp-content/uploads/sites/40/library/Barnes-implementing-the-social-model-chapter-2.pdf).

It came from disabled people describing their own exclusion, and design teams borrowed it later.

Same wrist ache, same mouse, but two completely different tickets get filed depending on which model the team defaults to.

The W3C frames accessibility around the environment rather than the person. [Its foundational page on accessibility, usability, and inclusion](https://www.w3.org/WAI/fundamentals/accessibility-usability-inclusion/) says that "sufficient contrast benefits people using the web on a mobile device in bright sunlight or in a dark room," and that captions "benefit people in noisy and in quiet environments."

Both features grew out of access needs, and both ended up serving people well beyond them.

None of this makes the medical model useless, and I'll get to that. But the two models aren't neutral synonyms for the same problem.

They point to different fixes, and whichever one gets picked first tends to become the only one considered.

The CPACC names five other models alongside these two. They range from an economic model that defines disability by its effect on a person's ability to work, to a charity model that regards disabled people as "unfortunate and in need of outside help."

Most of the day-to-day argument in software still comes down to two questions: is the deficit in the person or in the object, and who ends up doing the adjusting.

The mouse isn't a one-off example, either. A data table with tiny, tightly packed sort controls produces the same fork.

The medical-model fix hands the user a stylus and a note about zooming their browser. The social-model fix makes the controls bigger for everyone, because "small target, easy to mis-click" was never really a disability-specific problem.

## Solve for one, extend to many

A Microsoft developer blog post on the company's Inclusive Design approach calls this the "solve for one, extend to many" principle (it's one author's write-up, not an official methodology document).

The [examples it gives](https://devblogs.microsoft.com/premier-developer/microsoft-inclusive-design/) are worth sitting with, because each one starts as a fix for a single group and ends up serving a much wider one.

The diagram below traces the decision fork. The same complaint produces an individual workaround under the medical model, and an object-level fix under the social model.

```mermaid
flowchart TD
    A["Complaint: 'this doesn't work for me'"] --> B{Which model gets applied first?}
    B -->|Medical model| C["Fix the person: therapy, training, an individual workaround"]
    B -->|Social model| D["Fix the object: redesign the interface or process"]
    C --> E["Helps the one person who complained"]
    D --> F["Helps that person, plus everyone whose situation overlaps"]
```

*In text form: a complaint arrives and someone has to choose a model. The medical model leads to fixing the person, which helps only the one who complained. The social model leads to fixing the object, which helps that person and everyone whose situation overlaps.*

Closed captioning was built for people who are deaf or hard of hearing. It didn't stay there.

Anyone who has watched a video on a muted phone in a waiting room, or a kid learning to read by following the words on screen, has used captions built for someone else's ears.

High-contrast display settings grew out of low-vision needs. Now they help anyone trying to read a screen in direct sunlight.

One-handed device design was built, according to that same Microsoft post, for a person who has one arm.

It's also what makes a phone usable with a sprained wrist, or while holding an infant in the other arm. That use case has nothing to do with disability and everything to do with a hand being unavailable.

There's a reason the spillover keeps happening, and it isn't luck. An edge case forces a team to notice a constraint everyone else could quietly ignore.

That might be a control that has to work without fine motor precision, or a message that has to land without sound.

Once the constraint gets solved properly, plenty of people turn out to have been living with a milder version of the same problem. They just never called it a disability, so nobody built for it.

Now imagine the same three problems handed to a team defaulting to the medical model. The deaf viewer gets a "nice to have" ticket and a suggestion to ask a colleague for the notes.

The person with low vision is told to use browser zoom, not given a contrast setting baked into the product.

The person with one arm gets a keyboard-shortcut workaround, not a redesigned interface.

Each fix is real, but each one helps only the person who asked.

That's the actual mechanism behind "inclusive design helps everyone," a phrase used often enough to sound like marketing copy.

It's a claim about where in the process you choose to intervene, person or product. In the examples above, only one of those choices reached beyond the person who asked.

The obvious objection is cost. An individual accommodation is usually cheaper and faster than a redesign, at least on the day someone asks for it.

That's often true, and it's exactly why the medical model wins so many arguments in sprint planning.

What the comparison leaves out is the second, third, and fortieth request for the same accommodation, each one costing a different person their time and patience, while the redesign that would have closed all of them keeps getting deferred to next quarter.

Cheap-per-instance and cheap-overall are not the same number. A team that only measures the first one will tend to keep choosing the model that produces more tickets, not fewer.

## Why the CPACC doesn't let you pick a side

It would be tidy to end here with "social model good, medical model bad" and call it a rule. The CPACC Body of Knowledge won't let you, though.

It states plainly that "organizations generally use aspects of multiple models, particularly the social and medical models."

It also names a Functional Solutions Model, a practical perspective that identifies the limits a disability creates and aims to solve them through technological or methodological innovation.

The BoK says the work of accessibility professionals can be viewed through that model's lens.

The CPACC documents the blending as a habit, and the question below is my own framing, not the CPACC's.

Don't ask whether disability is fundamentally medical or fundamentally social. Ask what will actually get a specific person doing a specific task today.

Sometimes the honest answer is both at once: ship the redesigned version next quarter, and hand out the individual accommodation this week so nobody has to wait for it.

What the blend is not, though, is a shrug.

"We use a bit of both" can describe a deliberate practice, where each accommodation is tracked with an expiry date tied to the redesign that will replace it.

It can also describe a team that never picked either model on purpose and calls the resulting mess "pragmatic."

The two models were never competitors to be ranked, but the blending has to be a choice someone actually made, not the default that happens when nobody makes one.

The cost of getting it wrong lands on the disabled user, because an accommodation meant to last a week quietly becomes permanent when the redesign slips.

Prescription lenses are the clearest case. Nobody redesigns every book, sign, and screen in the world around one person's refractive error.

You get glasses instead, an individualized fix aimed squarely at the person, and it's the obviously correct call.

The same logic holds for a physical therapy plan after an injury, or screen reader settings tuned to one person's listening speed and verbosity. None of that is a design failure waiting to be fixed by universal design.

It's the right tool for a problem that is, in that instance, genuinely singular.

The object-level fix has limits of its own. Legacy code and third-party widgets can make a redesign unrealistic for a long time.

A fix that helps one group can also hurt another, such as bigger targets that cost a power user their dense table.

The social model has been criticised for underplaying impairment itself, such as chronic pain, which no redesign removes. I haven't researched that debate here.

Oliver himself said he finds the growing number of different models ["confusing rather than helpful"](https://disability-studies.leeds.ac.uk/wp-content/uploads/sites/40/library/Barnes-implementing-the-social-model-chapter-2.pdf), which is a fair warning against treating any list of models as settled.

The honest version of the claim is narrower than the confident version that gets stated as a rule.

The sources behind this piece all point toward building the fix into the object rather than the person. None describes a case where the medical model produces the better decision, but that's a gap in what they cover, not proof the case doesn't exist.

## A heuristic that survives contact with a deadline

None of this is useful if it stays theoretical, so here's the version that fits on a sticky note.

When a complaint about access lands on your desk, ask whether the object can change before you ask whether the person can adapt.

Picture a design review where someone flags that a form's error messages are announced by screen readers but never describe what to fix.

The medical-model instinct is to write a help article explaining how to interpret vague errors with assistive technology. The social-model instinct is to ask why the form doesn't just say what's wrong, for everyone.

Or picture a support ticket saying a modal dialog traps a keyboard user with no way out. The medical-model reflex hands that user a macro to force focus back to the page.

The social-model reflex fixes the focus trap once, in the shared component. Every future modal built from it inherits the fix, along with every user who never filed a ticket.

The second answer often pays for itself too, since a clearer error message or a working modal helps the sighted user who skimmed past it, the tired user reading at 11 p.m., and the screen reader user all at once.

That's the pattern the whole models argument has been describing: the object-level fix reaches people who never filed a ticket.

Swinging all the way to "always fix the object, never the person" is the same one-model trap wearing the other team's jersey.

The point of asking the object-level question first is to make sure it gets asked, since it's the one most often skipped when an individual workaround is sitting five minutes from done.

The same fork shows up in tooling. An editor that lets authors pick a heading by its size is [asking the author to adapt](/2026/cms-editor-breaks-heading-outline/).

An image field with one alt box has the same flaw, as I covered in [what every CMS image field needs](/2026/five-things-every-cms-image-field-is-missing/).

An accessibility overlay that promises a one-line fix is the medical model in plugin form, which I wrote about in [a year after the Accessibility Act](/2026/one-year-of-the-accessibility-act-unplug-your-mouse-and-see-what-breaks/).

None of this means skipping the individualized fix when someone genuinely needs one today, before the redesign ships. Ask the object-level question first, though, and you'll file fewer tickets that quietly assume the person was the thing that needed fixing.

The cheapest way to make that stick is one line in your ticket or pull request template for access issues: "Can the component change? If not, why not, and when will it?"

## Wrapping up

None of this requires a training session or a new framework on the wall. It requires noticing, the next time a complaint arrives, which question got asked first, whether the person or the object.

Ask which one you defaulted to on your last project.

Cheers!

## References

1. IAAP, [CPACC Body of Knowledge](https://www.accessibilityassociation.org/sfsites/c/resource/CPACCBoK), v4.0 (cover dated October 2023, revised February 2025)
2. W3C WAI, [Accessibility, Usability, and Inclusion](https://www.w3.org/WAI/fundamentals/accessibility-usability-inclusion/) (updated May 6, 2016)
3. Kat Holmes, [*Mismatch: How Inclusion Shapes Design*](https://mitpress.mit.edu/9780262539487/mismatch/) (MIT Press, hardcover October 2018, paperback September 2020)
4. Microsoft, [Microsoft Inclusive Design](https://devblogs.microsoft.com/premier-developer/microsoft-inclusive-design/), devblogs (July 17, 2020)
5. Mike Oliver, [The social model in context, chapter 2 of *Implementing the Social Model of Disability*](https://disability-studies.leeds.ac.uk/wp-content/uploads/sites/40/library/Barnes-implementing-the-social-model-chapter-2.pdf), Leeds Disability Archive
