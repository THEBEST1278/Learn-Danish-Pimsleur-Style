// Danish sounds and spelling, for the Sounds tab. Danish is written one way and said quite
// differently: many letters are soft or silent, and the vowels are many. Each card teaches a sound.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Danish voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "new", title: "Sounds 1 · The three extra letters",
        items: [
          S("ae", "vowel", "æ", "æble", "e", "Æ is the e of bed, a little longer", ex("Et æg.", "An egg.")),
          S("oe", "vowel", "ø", "brød", "ö", "O with a line: say ay, then round your lips as if for oh. It is close to the u of British fur", ex("En øl, tak.", "A beer, please.")),
          S("aa", "vowel", "å", "små", "aw", "A with a ring is aw, as in law. In names it is often still written a a: Aarhus is OR-hoos", ex("Hvad hedder det på dansk?", "What is that called in Danish?"), ["å"]),
        ],
      },
      {
        key: "vowels", title: "Sounds 2 · Vowels that surprise",
        items: [
          S("a", "vowel", "a", "mand", "a", "A is flat, close to the a of cat. Next to an r, and before k, p and m, it is ah: tak is tahk", ex("Min mand.", "My husband.")),
          S("y", "vowel", "y", "ny", "ü", "Y is always a vowel: say ee, and push your lips forward", ex("Tyve.", "Twenty.")),
          S("u", "vowel", "u", "nu", "oo", "U is oo, as in moon", ex("Jeg skal gå nu.", "I have to go now.")),
          S("e-weak", "vowel", "e", "kaffe", "uh", "At the end of a word e is a weak uh, and between other letters it nearly disappears", ex("En kaffe, tak.", "One coffee, please.")),
          S("ei", "vowel", "ej, eg, aj", "nej", "eye", "The teams e j, a j, and e g in small words are all the word eye: nej, nine without the n at the end; jeg, yigh", ex("Nej tak.", "No, thank you."), ["ej", "eg", "aj"]),
          S("av", "vowel", "av, af, ov", "havn", "ow", "A v is ow, as in now: v often turns into a soft w after a vowel", ex("Ved havnen.", "By the harbour."), ["av", "af", "ov"]),
          S("oej", "vowel", "øj", "højre", "oy", "Ø j is oy, as in boy", ex("Til højre.", "To the right.")),
        ],
      },
      {
        key: "soft", title: "Sounds 3 · The soft d and other melting letters",
        items: [
          S("soft-d", "cons", "d", "mad", "dh", "The famous one. After a vowel, d is soft: say the th of this, but keep the tip of the tongue down behind your lower teeth. To an English ear it sounds nearly like an l", ex("Tak for mad!", "Thanks for the food!"), ["ad", "ød", "id", "ed"]),
          S("silent-d", "spell", "nd, ld, rd", "vand", "(d)", "After n, l and r the d is silent: mand, a man, is man; kold, cold, is kol", ex("Et glas vand, tak.", "A glass of water, please."), ["nd", "ld", "rd"]),
          S("g", "spell", "g", "dag", "(w, y)", "Between and after vowels g melts away, into a y or a w, or into nothing: dag, a day, is daa", ex("I dag.", "Today."), ["ag"]),
          S("r", "cons", "r", "rød", "r", "R is made far back in the throat, very softly. At the end of a word it is only an a: hvor is vor, almost vo-a", ex("Rød og hvid.", "Red and white.")),
          S("et", "spell", "-et", "huset", "uhdh", "The ending et, which often means the, has a soft d at the end, not a t", ex("Vejret er godt.", "The weather is good."), ["et"]),
        ],
      },
      {
        key: "cons", title: "Sounds 4 · Consonant teams",
        items: [
          S("hv", "spell", "hv", "hvad", "v", "The h in front of v is silent, in all the question words", ex("Hvad er det?", "What is that?")),
          S("hj", "spell", "hj", "hjem", "y", "In h j the h is silent too: hjem, home, is yem", ex("Jeg vil hjem.", "I want to go home.")),
          S("sj", "cons", "sj, ch", "chef", "sh", "S j is sh, and so is c h in words from French", ex("Min chef.", "My boss."), ["sj", "ch"]),
          S("ptk", "cons", "p, t, k", "to", "puff", "At the start of a word p, t and k have a strong puff of air, and t is nearly ts: to, two", ex("To billetter, tak.", "Two tickets, please."), ["t"]),
          S("bdg", "cons", "pp, tt, kk", "lækker", "b, d, g", "Inside a word p, t and k lose their puff, and sound like b, d and g: ikke is IG-uh", ex("Jeg forstår ikke.", "I don't understand."), ["kk", "tt", "pp"]),
        ],
      },
      {
        key: "stoed", title: "Sounds 5 · The catch in the voice",
        items: [
          S("stoed", "spell", "’", "hun", "’", "Danish has a little catch in the throat, called stød, like the middle of uh-oh. It is never written, and it can tell two words apart: hun, she, has none; hund, a dog, has one. The course's voices make it; copy them", ex("Hun er højere end mig.", "She's taller than me."), ["hun"]),
          S("swallow", "spell", "…", "selvfølgelig", "…", "Danish swallows its endings. Selvfølgelig, of course, has five written syllables, and people say three. Learn the short sound first, and be glad of the spelling later", ex("Selvfølgelig!", "Of course!"), ["følgelig"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
