# Checking the Danish: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday spoken Danish, *du* to everyone. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*Tak for maden* → *tahk for MA-dhuhn*). It comes from the list `GUIDE` in [app/lang.js](../app/lang.js): if a word is wrong, change it there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Sounds tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the guide | Every word was written by hand, by ear for an English reader. Which ones would a learner get wrong? |
| `how-are-you`, `im-fine` | *Hvordan går det?*, *Det går godt*: what you would really say and answer? |
| `no-problem` | *Selv tak!* |
| `dont-know` | *Det ved jeg ikke*, or *Jeg ved det ikke* first for a beginner? |
| `bill` | *Må jeg bede om regningen?* |
| `i-can` | *Jeg kan godt* |
| `takeaway` | *To go, tak*: still what people say? |
| `half-past`, `quarter-past`, `quarter-to` | *Halv fire*, *kvart over to*, *kvart i fire* |
| `lost` | *Jeg er faret vild* |
| `thanks-food`, `enjoy` | *Tak for mad!* and *Velbekomme!*: explained rightly? |
| `thanks-last` | *Tak for sidst!*: explained rightly? |
| `cosy` | *Vi hygger os* |
| `god-willing`, `god-bless`, `thank-god` | The faith unit: *Hvis Gud vil*, *Gud velsigne dig*, *Gudskelov*. Is it what believers say today? |
| `story-over` | The usual end of a fairy tale? |
| `stoed` (sound pairs) | *hun* / *hund*, *mor* / *mord*, *man* / *mand*: do the two computer voices make the catch in the voice clear? |
| The songs | The words as they are usually sung? |
| Psalm 23 | It was written from memory: please check it against a printed Danish Bible. |
