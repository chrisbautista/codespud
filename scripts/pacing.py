#!/usr/bin/env python3
"""
pacing.py - cadence gate for codespud blog posts.

Measures the pacing of a markdown post against the canon band derived from
the 2014 - Nov 2022 corpus. Exits non-zero if a post falls outside the band,
so it can be used as a hard gate before publishing.

Canon corpus (9 posts, 2014 - Nov 2022):
    2014/quick-and-free-way-to-set-up-your-app-using-heroku.md   [outlier, excluded from band]
    2014/how-to-make-a-timer-stopwatch-using-angularjs.md
    2016/experiments-ajax-test.md
    2016/make-bash-prompt-work.md                                 [outlier, excluded from band]
    2019/how-to-use-custom-domains-to-github-pages.md
    2019/remote-development-setups.md                             <- pacing guide
    2022/accessible-tab-container.md
    2022/animated-bottom-bar.md
    2022/rock-paper-scissors-lizard-spock.md

The band is computed from the 7 non-outlier posts. `make-bash-prompt-work` is a
snippet list (89% one-sentence paragraphs) and `heroku` runs 5 paragraphs at 4.8
sentences each; both distort the band at opposite ends. They remain canon for
voice, but not for numbers.

Usage:
    python3 scripts/pacing.py content/blog/2026/my-post.md
    python3 scripts/pacing.py content/blog/2026/*.md
    python3 scripts/pacing.py --no-gate content/blog/2019/remote-development-setups.md
"""

import argparse
import os
import re
import sys

# ---------------------------------------------------------------------------
# Canon band. Derived from the 7 non-outlier posts in the 2014 - Nov 2022 corpus.
# `guide` is remote-development-setups.md, the named pacing reference.
# ---------------------------------------------------------------------------
#
# one_sentence_paras_pct floor/guide lowered 35.0/40.0 -> 18.0/20.0 on 2026-08-11
# per Chris's explicit request, after reviewing the drafts-folder-graveyard post
# written at ~20%. This is a deliberate standing change to the target, not a
# re-derivation from the canon corpus (which still measures 35-58%, median 42 -
# see STYLE_PROFILE.md section 3b). It does NOT reopen the "drifted era" band
# (13-29%, avoid): that era also had short average sentences, 2.9-3.5
# sentences/paragraph, and fragment triplets, none of which changed here. Every
# other row in this BAND, plus MAX_ASSERT_REVERSE and MAX_FRAGMENT_TRIPLETS
# below, are unchanged and still gate against those traits. See STYLE_PROFILE.md
# Manual Corrections, "One-sentence paragraph target" for the full note.
BAND = {
    "one_sentence_paras_pct": {"min": 18.0, "max": None, "guide": 20.0,
                               "label": "one-sentence paragraphs"},
    "sentences_per_para":     {"min": None, "max": 2.7,  "guide": 2.67,
                               "label": "sentences per paragraph"},
    # Ceiling is 18.0 rather than the canon max of ~17.0 so the band cannot fail
    # its own corpus on a rounding boundary. It guards against bloat, not against
    # the top of the canon.
    "words_per_sentence":     {"min": 9.0,  "max": 18.0, "guide": 13.9,
                               "label": "avg words per sentence"},
    "long_sentences_pct":     {"min": 4.0,  "max": None, "guide": 8.0,
                               "label": "sentences >= 25 words"},
    "words_per_para":         {"min": None, "max": 40.0, "guide": 37.0,
                               "label": "words per paragraph"},
}

# `long_sentences_pct` only applies to substantial posts. Three canon posts score
# 0% and all three are short (300-512 words) - there simply isn't room for a long
# sentence. Below this threshold the check is skipped rather than failed.
LONG_SENTENCE_MIN_WORDS = 700

# Tic ceilings. Neither construction appears in the canon corpus at these rates.
MAX_ASSERT_REVERSE = 2   # "Teams treat Vitest as a foreign framework. It isn't."
MAX_FRAGMENT_TRIPLETS = 0  # "Same pixels. Three alt texts. One is empty."

SHORT_SENTENCE_WORDS = 6   # threshold for "fragment"
LONG_SENTENCE_WORDS = 25   # threshold for "long sentence"

REVERSAL_OPENERS = re.compile(
    r"^(it|that|this|none|nobody|neither|not|no)\b", re.I)
NEGATION = re.compile(
    r"\b(isn't|isnt|doesn't|doesnt|wasn't|wasnt|won't|wont|can't|cant|didn't|"
    r"didnt|aren't|arent|hasn't|hasnt|not|none|nobody|neither|never)\b", re.I)
CONNECTIVES = re.compile(
    r"\b(because|which|although|while|since|whereas|so that|even though|"
    r"until|unless|after|before|when|though|as)\b", re.I)


def strip_markdown(text):
    """Reduce a post to its running prose: no frontmatter, code, HTML or URLs."""
    text = re.sub(r"^---.*?\n---\n", "", text, flags=re.S)   # frontmatter
    text = re.sub(r"<!--.*?-->", "", text, flags=re.S)       # HTML comments
    text = re.sub(r"```.*?```", "\n\n", text, flags=re.S)    # fenced code
    text = re.sub(r"`[^`\n]*`", "CODE", text)                # inline code
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", text)     # md links -> text
    text = re.sub(r"https?://\S+", "", text)                 # bare URLs
    text = re.sub(r"<[^>]+>", "", text)                      # HTML tags
    text = re.sub(r"&[a-z]+;|&#\d+;", " ", text)             # entities
    return text


def split_sentences(paragraph):
    parts = re.split(r"(?<=[.!?])\s+", paragraph)
    return [p.strip() for p in parts if p.strip()]


def extract_paragraphs(text):
    """Running prose paragraphs only - drops headings, lists, quotes, tables."""
    out = []
    for block in re.split(r"\n\s*\n", text):
        block = block.strip()
        if not block:
            continue
        if block.startswith("#"):
            continue
        if re.match(r"^\s*([-*+>|]|\d+[.)])\s", block):
            continue
        if block.startswith("|"):
            continue
        out.append(re.sub(r"\s+", " ", block))
    return out


def find_assert_reverse(paragraphs):
    """Short reversal sentence immediately following a longer assertion."""
    hits = []
    for para in paragraphs:
        sentences = split_sentences(para)
        for prev, cur in zip(sentences, sentences[1:]):
            words = cur.split()
            if len(words) > SHORT_SENTENCE_WORDS:
                continue
            if not REVERSAL_OPENERS.match(cur):
                continue
            if not NEGATION.search(cur):
                continue
            if len(prev.split()) < 4:
                continue
            hits.append(f"{prev} {cur}")
    return hits


def find_fragment_triplets(paragraphs):
    """Three or more consecutive short sentences inside one paragraph."""
    hits = []
    for para in paragraphs:
        sentences = split_sentences(para)
        run = []
        for sentence in sentences + [""]:
            if sentence and len(sentence.split()) <= SHORT_SENTENCE_WORDS:
                run.append(sentence)
                continue
            if len(run) >= 3:
                hits.append(" ".join(run))
            run = []
    return hits


def analyze(path):
    with open(path, encoding="utf-8") as handle:
        text = strip_markdown(handle.read())

    paragraphs = extract_paragraphs(text)
    if not paragraphs:
        return None

    sentences = []
    per_para_counts = []
    for para in paragraphs:
        found = split_sentences(para)
        per_para_counts.append(len(found))
        sentences.extend(found)

    if not sentences:
        return None

    lengths = [len(s.split()) for s in sentences]
    prose_words = sum(lengths)
    one_sentence = sum(1 for c in per_para_counts if c == 1)
    long_sentences = sum(1 for n in lengths if n >= LONG_SENTENCE_WORDS)

    return {
        "path": path,
        "prose_words": prose_words,
        "paragraphs": len(paragraphs),
        "sentences": len(sentences),
        "one_sentence_paras_pct": 100.0 * one_sentence / len(paragraphs),
        "sentences_per_para": len(sentences) / len(paragraphs),
        "words_per_sentence": prose_words / len(sentences),
        "long_sentences_pct": 100.0 * long_sentences / len(sentences),
        "words_per_para": prose_words / len(paragraphs),
        "connectives_per_100w": 100.0 * len(CONNECTIVES.findall(text)) / max(prose_words, 1),
        "assert_reverse": find_assert_reverse(paragraphs),
        "fragment_triplets": find_fragment_triplets(paragraphs),
    }


def check(stats):
    """Return (failures, skipped) as lists of human-readable strings."""
    failures, skipped = [], []

    for key, rule in BAND.items():
        value = stats[key]
        label = rule["label"]

        if key == "long_sentences_pct" and stats["prose_words"] < LONG_SENTENCE_MIN_WORDS:
            skipped.append(
                f"{label}: skipped ({stats['prose_words']} prose words "
                f"< {LONG_SENTENCE_MIN_WORDS})")
            continue

        if rule["min"] is not None and value < rule["min"]:
            failures.append(
                f"{label}: {value:.1f} is below the canon floor of {rule['min']:.1f} "
                f"(guide: {rule['guide']})")
        if rule["max"] is not None and value > rule["max"]:
            failures.append(
                f"{label}: {value:.1f} is above the canon ceiling of {rule['max']:.1f} "
                f"(guide: {rule['guide']})")

    n_reverse = len(stats["assert_reverse"])
    if n_reverse > MAX_ASSERT_REVERSE:
        failures.append(
            f"assert-then-reverse: {n_reverse} found, max is {MAX_ASSERT_REVERSE}")

    n_triplets = len(stats["fragment_triplets"])
    if n_triplets > MAX_FRAGMENT_TRIPLETS:
        failures.append(
            f"fragment triplets: {n_triplets} found, max is {MAX_FRAGMENT_TRIPLETS}")

    return failures, skipped


def report(stats, failures, skipped, verbose):
    print(f"\n{os.path.basename(stats['path'])}")
    print(f"  {stats['prose_words']} prose words, "
          f"{stats['paragraphs']} paragraphs, {stats['sentences']} sentences")

    for key, rule in BAND.items():
        lo = "-" if rule["min"] is None else f"{rule['min']:.1f}"
        hi = "-" if rule["max"] is None else f"{rule['max']:.1f}"
        print(f"  {rule['label']:<28} {stats[key]:6.1f}   "
              f"band {lo} to {hi}   guide {rule['guide']}")

    print(f"  {'connectives per 100w':<28} {stats['connectives_per_100w']:6.1f}   "
          f"band -                guide 2.7")
    print(f"  {'assert-then-reverse':<28} {len(stats['assert_reverse']):6d}   "
          f"max {MAX_ASSERT_REVERSE}")
    print(f"  {'fragment triplets':<28} {len(stats['fragment_triplets']):6d}   "
          f"max {MAX_FRAGMENT_TRIPLETS}")

    for note in skipped:
        print(f"  skip: {note}")

    if verbose:
        for hit in stats["assert_reverse"]:
            print(f"    assert-then-reverse: \"{hit}\"")
        for hit in stats["fragment_triplets"]:
            print(f"    fragment triplet:    \"{hit}\"")

    if failures:
        print("  FAIL")
        for failure in failures:
            print(f"    - {failure}")
    else:
        print("  PASS")


def main():
    parser = argparse.ArgumentParser(
        description="Check a blog post's pacing against the 2014 - Nov 2022 canon band.")
    parser.add_argument("paths", nargs="+", help="markdown post(s) to check")
    parser.add_argument("--no-gate", action="store_true",
                        help="report only, always exit 0")
    parser.add_argument("-v", "--verbose", action="store_true",
                        help="print the offending sentences")
    args = parser.parse_args()

    any_failed = False
    for path in args.paths:
        stats = analyze(path)
        if stats is None:
            print(f"\n{os.path.basename(path)}\n  no running prose found, skipped")
            continue
        failures, skipped = check(stats)
        report(stats, failures, skipped, args.verbose)
        if failures:
            any_failed = True

    print()
    if any_failed and not args.no_gate:
        print("Pacing gate: FAILED. See failures above.")
        return 1
    print("Pacing gate: passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
