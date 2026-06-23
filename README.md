# Which Way Is Time? 時

An **interactive, source-rated explainer** of a striking cross-linguistic idea: Mandarin
Chinese can talk about time on a **vertical** axis (上 *shàng* "up" = earlier, 下 *xià*
"down" = later), while the Western — and Irish — mind lays time out **horizontally**
(past on the left, future on the right). It explores the linguistic facts, the historical
roots, the famous experiments, and the deeper question of whether *language shapes thought*.

The defining feature is **intellectual honesty**: the popular "Chinese think vertically,
Westerners think horizontally" slogan is *part true and part myth*, so **nothing is asserted
without a cited source, every claim carries a confidence badge, and every source carries a
validity rating.** Where the science is unsettled, the page says so. Where there's a gap
(e.g. Ireland-specific research), it is flagged rather than filled with invention.

## Run it

It's a static site with **no build step and no network dependencies** (system fonts only,
no CDNs). Either:

```bash
# just open it
open index.html          # macOS  (or: xdg-open index.html on Linux)

# or serve it (recommended; identical result)
python3 -m http.server   # then visit http://localhost:8000
```

It is also ready to drop onto GitHub Pages as-is.

## What's inside

| Section | What it does |
|---|---|
| **The Two Axes** | An interactive SVG diagram. Toggle *Western mind* / *Mandarin mind* / *Show both*; drag the **NOW** marker; watch real time-words land on the horizontal and/or vertical axis. |
| **Characters & roots** | Click 上 / 下 / 前 / 后 to see how a spatial word doubles as a time word, with precise glosses; plus the (carefully hedged) traditional vertical-writing root. |
| **Run the experiment** | An illustrative, in-browser recreation of Boroditsky's priming paradigm — clearly labelled a *demonstration of the method, not real data* — beside what actually happened when researchers ran it. |
| **Does language shape thought?** | A slider across the linguistic-relativity spectrum, from discredited strong determinism to the supported weak version. |
| **Beyond the binary** | A world tour: English/Irish (L→R), Mandarin (adds vertical), Hebrew/Arabic (R→L), Kuuk Thaayorre (absolute east→west), Aymara (past in front). |
| **Ireland** | The honest answer to "where does Ireland sit?", including what the literature does *not* contain. |
| **Sources & validity ledger** | The full annotated bibliography, filterable by rating, with a one-line reason for each rating. |

## The honesty system

**Claim confidence** — ✅ Well-established · ⚠️ Contested/debated · 🟡 Plausible but thin · ⛔ Honest gap (not established).

**Source validity** — ★★★ strong (peer-reviewed + replicated/convergent, or an uncontested fact) · ★★ solid but contested (peer-reviewed, with active debate / failed replications) · ★ popular science / expert summary / reference · ☆ anecdotal / folkloric.

Ratings are this project's own editorial judgement of evidence strength, offered to help you
read critically — not the official verdict of any field.

### The honest bottom line
- ✅ **Linguistic fact:** Mandarin has a productive vertical time system (上/下) that English lacks.
- ⚠️ **Nuance:** Mandarin *also* uses horizontal front/back (前/后) — and Chen (2007) found horizontal is used *more*. Vertical is distinctive, not exclusive.
- ⚠️ **Contested:** whether this makes speakers *think* about time differently — yes (Boroditsky 2001, 2011) vs. no (Chen 2007; January & Kako 2007; Tse & Altarriba 2008). Modern consensus: a *weak*, context-dependent effect.
- ✅ **"Western/Irish horizontal":** is the **left→right mental timeline** that tracks Latin reading direction — *not* something in the words. No language uses "left/right" for time.
- ⛔ **Ireland:** no Ireland-specific time-perception study was found. Ireland exemplifies the general Western pattern; claims of a uniquely "Irish" sense of time are folklore.

## Architecture

```
index.html        semantic structure (sections are populated from data)
css/styles.css    theming — horizontal/X = warm amber, vertical/Y = cool teal; responsive; reduced-motion aware
js/data.js        SINGLE SOURCE OF TRUTH: every source, claim, character, world-tour card, spectrum node
js/app.js         all interactivity & rendering; nothing on screen is hard-coded prose
```

`data.js` is deliberately the only place claims live, so the honesty invariant —
*if it isn't sourced, it isn't stated* — is enforceable. A 🔎 next to a link means it points
to a web search rather than a single page verified at build time.

## Selected bibliography (see the in-page ledger for the full list + ratings)

- Boroditsky, L. (2001). *Does Language Shape Thought? Mandarin and English Speakers' Conceptions of Time.* Cognitive Psychology 43(1). **★★**
- Chen, J.-Y. (2007). *Failure of replicating Boroditsky (2001).* Cognition 104(2). **★★★**
- January, D. & Kako, E. (2007). *Re-evaluating evidence for linguistic relativity.* Cognition 104(2). **★★★**
- Boroditsky, L., Fuhrman, O. & McCormick, K. (2011). *Do English and Mandarin speakers think about time differently?* Cognition 118(1). **★★**
- Fuhrman, O. & Boroditsky, L. (2010). *Mental Time-Lines Follow Writing Direction (English vs Hebrew).* **★★★**
- Xiao, C. et al. (2018). *Both Earlier Times and the Future Are "Front".* Cognitive Science 42(3). **★★★**
- Boroditsky, L. & Gaby, A. (2010). *Remembrances of Times East* (Kuuk Thaayorre). Psychological Science 21(11). **★★★**
- Núñez, R. & Sweetser, E. (2006). *With the Future Behind Them* (Aymara). Cognitive Science 30(3). **★★★**
- Lucy, J. A. (1997). *Linguistic Relativity.* Annual Review of Anthropology 26. **★★★**
- Deutscher, G. (2010). *Through the Language Glass.* **★** · Pinker, S. (1994). *The Language Instinct.* **★** · McWhorter, J. (2014). *The Language Hoax.* **☆–★**

## Notes & limitations

- The in-browser "experiment" records nothing and proves nothing — it exists only to convey the method.
- A few citations link to a web search (🔎) where a single canonical URL wasn't verified at build time; titles, authors, years and venues are given so the work is unambiguous.
- Validity ratings are an editorial aid, not an authority.
