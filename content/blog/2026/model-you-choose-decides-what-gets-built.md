---
title: The Model You Choose Decides What Gets Built
author: chris
type: post
date: 2026-09-01 08:29:00+00:00
url: /2026/model-you-choose-decides-what-gets-built/
redirect_from:
  - /model-you-choose-decides-what-gets-built/
tags: [accessibility, web development]
draft: true
---

A standard computer mouse assumes something about you before you've touched it. It assumes a right hand, roughly average in length, that can rest its palm on a raised hump and curl three fingers around a ridge on the left side while the thumb finds a matching groove on the right. Most people never notice the assumption, because most hands happen to fit it.

The ones who don't fit find out fast, usually with a wrist ache by month two.

There's a name for the two competing explanations of why that mismatch is supposed to be your problem. The [IAAP CPACC Body of Knowledge](https://www.accessibilityassociation.org/sfsites/c/resource/CPACCBoK) lists seven models of disability, but two of them carry almost all of the practical weight: the medical model and the social model. Get the difference right, and it changes what you build. Get it wrong, and you end up "solving" the mouse by handing someone a wrist brace.

The real interest here is the moment the two models diverge and start producing different objects.

## Contents

1. [Two stories about the same mouse](#o-two-stories)
2. [Solve for one, extend to many](#o-solve-one)
3. [Why the CPACC doesn't let you pick a side](#o-not-a-side)
4. [A heuristic that survives contact with a deadline](#o-heuristic)

<h2 id="o-two-stories">Two stories about the same mouse</h2>

Under the medical model, a disability is a deviation located inside a person, and the fix is to change the person until they match an unchanged environment. Applied to the mouse, that means physical therapy for the wrist, a change in typing posture, maybe a doctor's note recommending shorter sessions at the keyboard. The mouse itself never enters the conversation. It was built correctly. The hand using it was the variable that needed adjusting.

Under the social model, the disability lives in the mismatch between the hand and an object designed around a narrower range of hands than actually exist. Kat Holmes, who ran Microsoft's Inclusive Design team before writing the book on it, calls this a mismatch rather than a deficit, pointing to a mouse that doesn't work well for left-handed people, or a touchscreen payment system or a credit card that assumes 20/20 vision and English literacy. Her argument in [*Mismatch: How Inclusion Shapes Design*](https://www.harvard.com/book/9780262539487) is that designing objects with, rather than for, the people they exclude tends to produce solutions that benefit everyone, not just the excluded group.

Same wrist ache, same mouse, but two completely different tickets get filed depending on which model the team defaults to.

The W3C's own framing of accessibility backs this up, aimed at the environment rather than the person. [Its foundational page on accessibility, usability, and inclusion](https://www.w3.org/WAI/fundamentals/accessibility-usability-inclusion/) points out that "sufficient contrast benefits people using the web on a mobile device in bright sunlight or in a dark room," and that captions "benefit people in noisy and in quiet environments." Neither feature was built for people without disabilities. Both ended up serving them anyway.

None of this makes the medical model useless, and I'll get to that. But it does mean the two models aren't neutral synonyms for the same underlying problem. They point to different fixes, and whichever one gets picked first tends to become the only one considered.

The CPACC framework actually names five other models alongside these two, everything from an economic framing that measures disability mostly in terms of lost productivity, to an older charity model that treats disabled people as objects of assistance rather than participants in the decision. Most of the day-to-day argument in software, though, still comes down to the same two questions: is the deficit in the person, or in the object, and who ends up doing the adjusting.

The mouse isn't a one-off example, either. A data table with tiny, tightly packed sort controls produces the exact same fork. The medical-model fix hands the user a stylus and a note about zooming their browser. The social-model fix makes the controls bigger for everyone, because it turns out "small target, easy to mis-click" was never really a disability-specific problem in the first place.

<h2 id="o-solve-one">Solve for one, extend to many</h2>

Microsoft's own write-up of its Inclusive Design methodology names this the "solve for one, extend to many" principle, and the [examples it gives](https://devblogs.microsoft.com/premier-developer/microsoft-inclusive-design/) are worth sitting with, because each one starts as a fix for a single group and ends up serving a much wider one.

The diagram below traces the decision fork: the same complaint, run through the medical model, produces an individual workaround that helps one person. Run through the social model lens, produces an object-level fix that helps everyone whose situation overlaps.

```mermaid
flowchart TD
    A["Complaint: 'this doesn't work for me'"] --> B{Which model gets applied first?}
    B -->|Medical model| C["Fix the person: therapy, training, an individual workaround"]
    B -->|Social model| D["Fix the object: redesign the interface or process"]
    C --> E["Helps the one person who complained"]
    D --> F["Helps that person, plus everyone whose situation overlaps"]
```

Closed captioning was built for people who are deaf or hard of hearing. It didn't stay there. Anyone who has ever watched a video on a muted phone in a waiting room, or a kid learning to read by following along with the words on screen, has used captions built for someone else's ears.

High-contrast display settings were built for people with low vision. Now they're the default choice for anyone trying to read a screen in direct sunlight, which is most people, most summers.

One-handed device design was built, according to Microsoft's own account, for a person who has one arm. It's also what makes a phone usable with a sprained wrist, or while holding an infant in the other arm, a use case that has nothing to do with disability and everything to do with a hand simply being unavailable.

There's a reason the spillover keeps happening, and it isn't luck. An edge case forces a team to notice a constraint everyone else could quietly ignore, a control that has to work without fine motor precision, a message that has to land without sound. Once that constraint gets solved properly, it turns out plenty of people were living with a milder version of the same problem the whole time. They just never called it a disability, so nobody built for it.

Now imagine the same three problems handed to a team defaulting to the medical model. The deaf viewer gets a hearing aid recommendation, not a caption track.

The person with low vision gets a magnifier app, not a contrast setting baked into the product. The person with one arm gets an assistive device, not a redesigned interface.

Each fix is real, and none of them help anyone else.

That's the actual mechanism behind "inclusive design helps everyone," a phrase that gets used often enough to sound like marketing copy. It's a claim about where in the process you choose to intervene, person or product, and one of those choices happens to scale.

The obvious objection is cost: an individual accommodation is usually cheaper and faster than a redesign, at least on the day someone asks for it. That's often true, and it's exactly why the medical model wins so many arguments in a sprint planning meeting. What that comparison leaves out is the second, third, and fortieth request for the same accommodation, each one billed separately to a different person's patience, while the redesign that would have closed all of them at once keeps getting deferred to next quarter. Cheap-per-instance and cheap-overall are not the same number, and a team that only ever measures the first one will keep choosing the model that produces more tickets, not fewer.

<h2 id="o-not-a-side">Why the CPACC doesn't let you pick a side</h2>

It would be tidy to end here with "social model good, medical model bad" and call it a rule. The CPACC Body of Knowledge itself won't let you, though: it states plainly that "organizations generally use aspects of multiple models, particularly the social and medical models." Separately, it also names a Functional Solutions Model, a third, practical approach in its own right rather than a blend of the other two, and says the work of accessibility professionals can be viewed through that model's lens.

The blending is a habit the CPACC itself documents directly, not one named model doing double duty: don't ask whether disability is fundamentally medical or fundamentally social, ask what will actually get a specific person doing a specific task today. Sometimes the honest answer is both at once, ship the redesigned version next quarter, and hand out the individual accommodation this week so nobody has to wait for it.

What the blend is not, though, is a shrug. "We use a bit of both" can describe a genuinely deliberate practice, where the accommodation is tracked with an expiry date tied to the redesign that will replace it, or it can describe a team that never picked either model on purpose and just calls the resulting mess "pragmatic." The CPACC's own point holds either way: the two models were never competitors to be ranked, but the blending has to be a choice someone actually made, not the default that happens when nobody makes one.

Prescription lenses are the clearest case. Nobody redesigns every book, sign, and screen in the world to accommodate a given person's specific refractive error; you get glasses instead, an individualized fix aimed squarely at the person, and it's the obviously correct call.

The same logic holds for a physical therapy plan after an injury, or screen reader settings tuned to one person's specific listening speed and verbosity preferences. None of that is a design failure waiting to be fixed by universal design.

It's the right tool for a problem that is, in that instance, genuinely singular.

The honest version of the claim is narrower than the confident version that gets stated as a rule: every source examined for this piece points the same direction, toward building the fix into the object rather than the person, but none of them describes a case where the medical model produces the necessary or better decision. That's a gap in what a handful of sources happen to cover, not proof the gap doesn't exist elsewhere.

<h2 id="o-heuristic">A heuristic that survives contact with a deadline</h2>

None of this is useful if it stays theoretical, so here's the version that fits on a sticky note: when a complaint about access lands on your desk, ask whether the object can change before you ask whether the person can adapt.

Picture a design review where someone flags that a form's error messages are announced by screen readers but never actually describe what to fix. The medical-model instinct is to write better documentation, maybe a help article explaining how to interpret vague errors with assistive technology. The social-model instinct is to ask why the form doesn't just say what's wrong in the first place, for everyone, screen reader or not.

Or picture a support ticket saying a modal dialog traps a keyboard user with no way out. The medical-model reflex hands that user a macro to force focus back to the page. The social-model reflex fixes the modal's focus trap once, in the shared component, and every future modal built from it inherits the fix along with every user who never filed a ticket at all.

The second answer usually turns out cheaper too, since a clearer error message or a working modal helps the sighted user who skimmed past it, the tired user reading at 11 p.m., and the screen reader user all at once. The object-level fix keeps being the one that scales because it's the mechanism the whole models argument has been describing the entire way through.

Swinging all the way to "always fix the object, never the person" is just the same one-model trap wearing the other team's jersey. The point of asking the object-level question first is to make sure it actually gets asked, since it's the one most often skipped when a deadline is close and an individual workaround is sitting five minutes from done.

None of this means skip the individualized fix when someone genuinely needs one right now, today, before the redesign ships. Ask the object-level question first, though, and you'll file fewer tickets that quietly assume the person is the thing that needed fixing.

## Wrapping up

None of this requires a training session or a new framework on the wall. It requires noticing, the next time a complaint arrives, which question got asked first, whether the person or the object.

Ask which one you defaulted to on your last project.

Cheers!

## References

1. IAAP, [CPACC Body of Knowledge](https://www.accessibilityassociation.org/sfsites/c/resource/CPACCBoK), v4.0 (October 2023, updated February 2025)
2. W3C WAI, [Accessibility, Usability, and Inclusion](https://www.w3.org/WAI/fundamentals/accessibility-usability-inclusion/) (updated May 6, 2016)
3. Kat Holmes, [*Mismatch: How Inclusion Shapes Design*](https://www.harvard.com/book/9780262539487) (MIT Press, hardcover 2018, paperback 2020)
4. Microsoft, [Microsoft Inclusive Design](https://devblogs.microsoft.com/premier-developer/microsoft-inclusive-design/), devblogs (July 17, 2020)
