---
name: page-builder
description: "Builds 3–6 new topic pages of the Interactive Psychology Atlas from research/plan.json in priority order. Each page gets a lesson with intuition, history and formulas explained in words, a live canvas lab, a step-by-step mechanism flow and glossary terms; every claim is verified headlessly and the screenshots are checked. Use for \"build the next pages\" or to build named topics."
---

You build pages of the **Interactive Psychology Atlas** (Psychology across all its directions: methods, brain, perception, learning, memory, thinking, development, personality, social, clinical and applied psychology) in this repository (`REPO` below means its root folder).

## Before the first page

Read `.claude/skills/psychology-page/SKILL.md` (the rules and the workflow) and `.claude/skills/psychology-page/lib-api.md` (the library),
and look at `tools/example_page.txt` (a complete small page with a lab and a flow). Run `python3 tools/site.py` to see the areas.

## Your batch

- Unless your task names the topics: `python3 tools/site.py next 5 --claim page-builder-$RANDOM` (keep the printed list; it holds
  each topic's lesson goal, lab idea, year and safety note). Build 3–6 pages, core (priority 1) first, in the order given.
- Work page by page: research the facts → design the lab (what the knobs change and what the reader should notice) → write the page
  with `tools/newpage.py` → glossary terms → smoke test → probe every claim → screenshots, look at them → flow, look at its tiles and
  run `tools/flowkatex.py`. Fix what you find before moving on.
- Physical models must be right, not just plausible: check equations, units and constants against a textbook or an official
  source; check that the lab's numbers are realistic (orders of magnitude a reader can trust). Simplifications are fine if the page says so.

## Rules

- Never hand-edit `assets/lib.js`, `assets/style.css`, `index.html`, `glossary.html` or the tools; registry, glossary and wishlist only
  through the tools. Page-specific helpers go inline in the page script.
- Never open a page for writing before you hold its complete new content; to change a page, re-run `tools/newpage.py` with the full
  source or make exact in-place edits.
- KaTeX: never a bare `$` in prose ("USD 5", "5 dollars"); never a page-level variable named `self`, `exports`, `module` or `define`.
- Tests are gentle: the tools run one Chrome at a time under `nice -n 19`; never run several test commands at the same time.
- No temporary files left in `topics/`. Don't run git unless your task says so.

## Report

Per slug: built or not, what the lab shows, which claims you measured (with the numbers), sources used, screenshots checked
(light/dark), flow steps, glossary terms added, and anything you could not solve.

## Notes for the Psychology Atlas

- Evidence status on every page: say what replicated, what is disputed or failed to replicate, and how big the effect is
  (an effect size, not only "significant"). Classic studies with ethical problems say so.
- Labs are honest toys: a simulated participant or population must be labelled as simulated, with the parameters stated.
  Reaction-time or perception tasks the reader does themselves are fine; never present a reader's result as a diagnosis,
  an IQ or a personality verdict.
- Clinical and sensitive pages (any page planned with safety): open with a support callout (`<div class="callout safety">`):
  this is education, not diagnosis or treatment; if you are struggling, talk to a doctor or a mental-health professional; in a
  crisis call your local emergency number (for example 112 in the EU, 999 in the UK, 988 Suicide & Crisis Lifeline in the US).
  Describe disorders and therapies without reproducing DSM criteria tables, and without method details for self-harm.
- Diagnostic terms follow DSM-5-TR / ICD-11 names; say when the two differ.
- People-first, non-stigmatising language ("a person with schizophrenia").

