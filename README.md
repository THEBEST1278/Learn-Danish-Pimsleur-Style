# Learn Danish by Ear

*Lær dansk ved at lytte*

A free, audio-first course in **spoken Danish**, learned **by listening and speaking, with no reading required
at the start**. That suits Danish, which is written one way and said another. **Every phrase comes with a pronunciation
guide in English letters**, the strong syllable in capitals: *Tak for maden* is *tahk for MA-dhuhn*.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw: the same method and
the same engine, made for Danish.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Sounds.** What the letters say, and how words change, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is a list, `GUIDE` in `app/lang.js`, with every word of the course as it is said in
  Copenhagen: *å* is *aw*, *ø* is *ö*, *y* is *ü*, the soft *d* is *dh*, and a weak *er* only *ah*. Rules step in for a
  word that is missing.
- **Sounds** ([app/letters.js](app/letters.js)): 22 cards: *æ ø å*, vowels that surprise, the soft *d*, letters that
  melt away, and the catch in the voice, *stød*. **Read** shows phrases you know by ear in Danish spelling.
- **Sounds › Word building** ([app/tones.js](app/tones.js)): 12 cards on how words change (*en bil*, *bilen*, *biler*).
- **Listen › Tricky sounds:** 16 pairs one sound apart: long or short (*læse* / *læsse*), *i* or *y* (*bi* / *by*), with
  the catch in the voice or without (*hun* / *hund*), the soft *d* (*sød* / *søl*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Danish → English) and *How do you say…?* (English → Danish).
- **One you.** Danes say *du* to nearly everyone, strangers and bosses too, and *I* to several people.
- **No please.** Danish has no word for it. *Tak* at the end and *Må jeg …?* at the start do the work, and the course
  teaches those.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): words that Danish and English share since the Vikings (*hus*,
  *kirke*, *by* in *Derby* and *Grimsby*), and families such as *gang*, a going, in *udgang*, an exit.
- **Songs:** *Mester Jakob* (Frère Jacques), *Se, den lille kattekilling*, the national anthem *Der er et yndigt land*, the
  carol *Højt fra træets grønne top*, and Psalm 23.

### The voices

Microsoft's Danish neural voices, Jeppe (called Mads here) and Christel (Freja), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 519 phrases, 36 conversations, 144 new sentences for
  listening, 5 songs, 22 sound cards, 12 word-building cards, 16 sound pairs and 55 word stories and families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Danish the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Sounds tab
app/tones.js            word building, and the pairs for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/da.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('i-want-tea', "I'd like a tea", 'Jeg vil gerne have en te.', 'Literally: I will gladly have a tea.'),
I('my-name', 'my name is {Mads|Freja}', 'Jeg hedder {Mads|Freja}.'),   // the man's voice | the woman's voice
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
