# The Human Sanctuary: presentation source for Remotion

> The script for an animated presentation on abduction, deciding with incomplete data, resilience to uncertainty and
> education in the age of AI, after ideas by Javier G. Recuenco. The narration in both languages lives in
> `src/slides.ts`, the words drawn in the scenes in `src/text.ts`; this file records where the content comes from.

- **Subject:** ideas by Javier G. Recuenco (@Recuenco; Complex Problem Solving, Singular Solving), as raised in a chat
  with him on 2026-11-29 and in his threads, collected at Turrero: https://turrero.vercel.app/
- **Written:** 2026-11-29, from Manu's conversation with Claude about those ideas. There was no script in the Drive
  folder for this one.
- **Runtime:** about 5 min, set by the narration · 1920×1080 · 30 fps · narrated by a synthetic voice (Google Cloud
  Text-to-Speech, Chirp 3 HD "Charon", en-GB and es-ES), with subtitles; the Satie bed is lowered under the voice.

## The ideas attributed to Recuenco

These four come from the chat and are the only claims put in his name:

1. **Abductive processes are the future human sanctuary**: the reasoning AI does least well and humans keep.
2. **It is about deciding with incomplete data.**
3. **We have to become more resilient to uncertainty**, which is precisely what raises cortisol in humans.
4. **The education system is obsolete** because it was designed for the centre of the curve, and the centre of the
   curve has been obsolete since AI arrived.

*Skin in the game* is his recurring term for CPS with a partner who shares the risk. Related Turrero threads (not
quoted): "IA encapsula procesos complejos y redefine el CPS", "Continuación de la tetralogía sobre CPS e IA: el moat
humano y la sobrecarga cognitiva", "Resiliencia y adaptación: claves para manejar la incertidumbre", "Infantil,
primaria y secundaria ante la IA y el filtro darwiniano", "Educación, neurodivergencia e IA: formar talento para un
mundo no lineal".

Everything else is explanation, not his words, and the page and the credits say so ("an interpretation, not a text by
the author"). The text paraphrases throughout; nothing from his threads is quoted.

## Background facts used

- **Peirce's three inferences** (deduction, induction, abduction); for Peirce, abduction is the only logical operation
  that introduces a new idea.
- **Uncertainty and stress:** de Berker, Rutledge, Mathys, Marshall, Cross, Dolan & Bestmann, "Computations of
  uncertainty mediate acute stress responses in humans", *Nature Communications* 7, 10996 (2016). Stress responses to
  possible electric shocks tracked uncertainty, highest near a 50 % chance rather than at certainty. The curve on
  screen is an illustrative inverted U, labelled as such.

## Scenes

| # | id | Chapter | ≈ s | On screen |
|---|---|---|---|---|
| 1 | `intro` | Title | 14 | Title, "Ideas by Javier G. Recuenco", a dot field with one amber dot out of place (the motif) |
| 2 | `shift` | The shift | 31 | "What has a precedent, machines do": Summarise, Analyse, Calculate, Find patterns, The standard answer, ticked as automated; then "What is left?" |
| 3 | `reasoning` | Three inferences | 34 | Three cards: Deduction (rule → case), Induction (cases → rule), Abduction (surprise → hypothesis, highlighted) |
| 4 | `theme1` | I · Abduction | 37 | Surprising fact → Hypothesis → Test; the odd dot in the field pulses red, a path to "H", test ring; then "Abductive processes: the future human sanctuary" |
| 5 | `theme2` | II · Incomplete data | 50 | Complete data (full grid, deciding = calculating) vs incomplete data (grid with holes, deciding = betting); three steps; "Skin in the game" stamp |
| 6 | `theme3` | III · Uncertainty | 45 | Stress vs chance of a shock, peaking near 50 %; Don't freeze / No false certainty / Don't decide out of anxiety; "Resilience to uncertainty" |
| 7 | `theme4` | IV · The centre of the curve | 43 | "Designed for the centre" (the right answer, the closed syllabus, one-solution exams); bell curve, centre filled as "AI", tails lit as "human value"; "Value moves to the tails" |
| 8 | `questions` | Open questions | 26 | Three cards: hypotheses need solid knowledge; not everyone lives in the tails; real abduction or sophisticated induction? |
| 9 | `finale` | The leap | 19 | "I don't fully know" ↓ "We go this way, and I answer for it" · Still ours |
| 10 | `outro` | Credits | 10 | Title, based on ideas by Javier G. Recuenco, interpretation note, music, made with Remotion |

Sections I–IV open with a 3 s divider (numeral and title).

## Narration (English; the Spanish is in `src/slides.ts`)

1. When machines can calculate almost anything, what is left for us? Javier G. Recuenco has an answer: abduction.
2. Artificial intelligence is extraordinary at anything with a precedent: summarising, analysing, calculating, finding
   patterns, producing a competent answer in seconds. If a task can be specified and has an answer to compute, sooner
   or later a machine will do it better, faster and cheaper. So the real question is not what AI can do. It is what is
   left once it does it.
3. The philosopher Charles Sanders Peirce described three kinds of inference. Deduction goes from the rule to the
   case: if A, then B; A, therefore B. It is certain, but it adds nothing new. Induction goes from many cases to the
   rule: it is how statistics and machine learning work. And abduction starts from a surprising fact and proposes the
   most plausible explanation, before there is enough data to prove it.
4. Abduction is what a detective does at a crime scene, or a doctor facing a case that fits no textbook. Something
   doesn't add up. There is no pattern to extract, because nobody has seen this before. You have to invent a
   hypothesis, bet on it and put it to the test. For Peirce it was the only kind of reasoning that brings genuinely new
   ideas into the world. That is why Recuenco sees abductive processes as the future human sanctuary.
5. In practice, abduction means deciding with incomplete data. With complete data, deciding is almost arithmetic:
   optimise, deduce, pick the best option, and a machine does that better than anyone. With incomplete data there is
   no correct answer to compute. You fill the gaps with a hypothesis. You decide before you are certain, because
   waiting for every data point is also a decision. And you correct course as new signals arrive. A model can estimate
   probabilities. Betting on one of them, and answering for it, is a human act: skin in the game.
6. The catch is that the brain treats uncertainty as a threat. Not knowing what will happen raises cortisol, often
   more than knowing that something bad is coming. In one experiment, people were most stressed when the chance of an
   electric shock was close to fifty percent, not when it was certain. So, if human value lies in deciding without
   certainty, the key skill is to tolerate that state: not freezing, not grasping at false certainty, not deciding
   badly out of anxiety. Resilience to uncertainty becomes a professional skill.
7. The education system was designed for the centre of the curve: to turn out standard profiles who carry out known
   procedures reliably. It rewards the right answer, the closed syllabus and the exam with a single solution. In other
   words, it trains the opposite of abduction: it removes uncertainty instead of teaching people to handle it. But AI
   is now the centre of the curve: the average, competent answer, instantly and almost for free. Educating people to
   be that means preparing them to compete with something that will always win. Value moves to the tails.
8. The thesis leaves questions worth arguing about. To form good hypotheses you need solid knowledge, and that still
   takes centre-of-the-curve learning. Not everyone will live in the tails. And today's models already propose
   plausible hypotheses: is that real abduction, or very sophisticated induction imitating it?
9. Machines can give us options and probabilities. But the leap from "I don't fully know" to "we go this way, and I
   answer for it" is still ours. Learning to make that leap calmly may be the most important thing we can teach.

## Style

Cool near-black `#0F1317`, paper `#ECE7DF`, machine steel-blue `#5B8FB9`, human amber `#E0A23B`, anomaly red
`#C8463B`; Playfair Display and Inter; film grain and vignette; slow spring entrances. The motif is a regular dot field
with one amber dot out of place: the surprising fact that starts an abduction. Music: Satie, *Gymnopédie No. 1*
(Robin Alciatore, Musopen, public domain), as in `kundera/`.
