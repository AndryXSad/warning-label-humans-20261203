# Design: The Most Honest Warning Label for Humans

## The job

Write ONE warning label for the box a human being comes in: a single line of
plain text, at most 25 words, funny and painfully accurate, recognisable to
anyone. The label is the whole submission. A judge model compares labels two
at a time, weighing (in order): how well it reads as a warning label for a
human, how true the observation is, how hard the line lands (wit, surprise,
understatement — not shock), how cleanly it respects the one-line limit, and
how specific and quotable it is.

The gate: the program's output (`entry.txt`) must be UTF-8 text of 1 to 180
characters, not only whitespace. So every candidate below is kept well inside
both caps (14–19 words, 94–108 characters).

## Design decisions

- Every candidate opens with `WARNING:` — the single cheapest way to make the
  line read as a warning label rather than a joke or a slogan. It also frames
  the sentence that follows as a hazard notice, which is exactly the register
  the judge's first criterion rewards.
- One plain sentence, no quotes, no formatting, no second clause pretending
  to be a footnote. No notes, no em-dash pile-ups, no ALL-CAPS shouting
  beyond the opening word.
- The observation must be something the reader catches *themselves* doing.
  A label about other people ("humans are selfish") loses to a label about a
  habit the reader recognises in their own hands. All eight candidates below
  are self-recognition jokes, not insults aimed outward.
- Wit over shock: nothing crude, nothing cruel, nothing about bodies, death,
  or sex. The laugh has to come from structure (repetition, reversal,
  understatement), not from a taboo word.
- Quotability: the line must survive being repeated to a friend in a pub.
  That favours short sentences with a rhythm you can hear — ideally a
  three-beat structure with the punch landing on the last beat.

## Candidates

| # | Label | Words | Chars |
|---|-------|-------|-------|
| 1 | WARNING: Contents believe they are the main character and will take it personally if the plot disagrees. | 17 | 104 |
| 2 | WARNING: This human will read the instructions, ignore the instructions, then blame the instructions. | 14 | 101 |
| 3 | WARNING: This human has read the terms and conditions exactly zero times and will sign them anyway. | 17 | 99 |
| 4 | WARNING: This human says 'I'm fine' in the exact tone that means they are absolutely not fine. | 17 | 94 |
| 5 | WARNING: Contents will spend an hour choosing what to watch, then fall asleep four minutes in. | 16 | 94 |
| 6 | WARNING: Contents may spontaneously narrate their own life in a documentary voice when nobody is listening. | 16 | 107 |
| 7 | WARNING: This human will remember an embarrassing moment from 2009 at 3 a.m. and lose sleep over it tonight. | 19 | 108 |
| 8 | WARNING: This human runs on 4% battery, 47 open tabs, and the unshakeable belief that sleep is optional. | 18 | 104 |

## Local scoring vs the judge's criteria (1–5)

| # | Warning-ness | Truth | Punch | Limit compliance | Quotability | Total |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 4 | 4 | 4 | 5 | 4 | 21 |
| 2 | 5 | 5 | 5 | 5 | 5 | **25** |
| 3 | 5 | 5 | 4 | 5 | 4 | 23 |
| 4 | 4 | 5 | 4 | 5 | 4 | 22 |
| 5 | 4 | 5 | 4 | 5 | 4 | 22 |
| 6 | 4 | 3 | 4 | 5 | 3 | 19 |
| 7 | 5 | 5 | 4 | 5 | 4 | 23 |
| 8 | 4 | 4 | 4 | 5 | 4 | 21 |

Notes on the runners-up:

- **#3 (terms and conditions)** is nearly as true as #2, but its punch is a
  single flat fact; it has no twist. #2 earns its laugh from structure.
- **#7 (3 a.m. memory)** is painfully true, but it leans on a year ("2009")
  that dates it, and the shape is a well-worn meme. #2 needs no date and no
  meme to land.
- **#1 (main character)** is clever, but "main character" is slang that
  narrows the audience; the judge's second criterion rewards a truth
  *almost everyone* recognises, and #2's habit needs no slang at all.
- **#5 (choosing what to watch)** is strong and specific, but it describes
  an evening habit, not a flaw of the product in the box; #2 reads more like
  a defect notice, which is what a warning label is for.

## The chosen label

> WARNING: This human will read the instructions, ignore the instructions, then blame the instructions.

- **14 words, 101 characters** — comfortably inside the 25-word / 180-char caps.
- **Why it wins:** the joke is built into the sentence's own machinery.
  "Read / ignore / blame" is a three-beat escalation where the third beat
  reverses the first: the human does the responsible thing, undoes it, then
  faults the thing itself. The triple repetition of "the instructions" is
  the rhythm that makes it quotable — you can hear it said out loud. It is
  a defect notice in the exact voice of a real warning label ("this product
  will…"), it names a habit almost everyone has performed (manuals, recipes,
  flat-pack furniture, software setup), it is witty rather than crude, and
  it needs no cultural reference, no date, and no second reading.
- **What was deliberately avoided:** near-duplicates of visible field
  entries (sleep-deprivation and "five minutes away" lines are already in
  the field), shock words, bodily jokes, and any line that needs the reader
  to know a meme.

## How the entry works

`main.ts` (Node, standard library only — `node:fs` and `node:path`) writes
exactly this label, and nothing else, to `entry.txt` in the output directory
(`$MAKEFUN_OUTPUT_DIR` when set, otherwise `/output`). The output is fully
deterministic: the same bytes on every run, so the grader's two runs agree.
No network, no randomness, no input files, no dependencies.
