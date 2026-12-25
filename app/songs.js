// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Danish), en (meaning), gloss: [English, Danish] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "jakob",
    title: "Mester Jakob",
    titleEn: "Master Jacob",
    artist: "Traditional · a children’s round",
    source: yt("Mester Jakob børnesang"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques, Are you sleeping, Brother John? The easiest place to start.",
    sections: [
      { name: "Song", lines: [
        { th: "mester Jakob, mester Jakob", en: "Master Jacob, Master Jacob", gloss: [["Master", "mester"], ["Jacob", "Jakob"]] },
        { th: "sover du? sover du?", en: "are you sleeping? are you sleeping?", gloss: [["you", "du"], ["sleeping", "sover"]] },
        { th: "hører du ej klokken? hører du ej klokken?", en: "don’t you hear the bell? don’t you hear the bell?", gloss: [["don’t", "ej"], ["you", "du"], ["hear", "hører"], ["the bell", "klokken"]] },
        { th: "bim, bam, bum", en: "ding, dang, dong", gloss: [["ding", "bim"], ["dang", "bam"], ["dong", "bum"]] },
      ] },
    ],
    words: [
      { id: "song-sleeping", en: "are you sleeping?", th: "Sover du?" },
      { id: "song-bell", en: "the bell; the clock", th: "Klokken." },
    ],
  },
  {
    id: "killing",
    title: "Se den lille kattekilling",
    titleEn: "See the little kitten",
    artist: "Traditional · a nursery rhyme",
    source: yt("Se den lille kattekilling"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "A kitten wants the fish in the bucket, and it doesn’t end well. Danish children act it out with their hands.",
    sections: [
      { name: "Song", lines: [
        { th: "se den lille kattekilling", en: "see the little kitten", gloss: [["see", "se"], ["the", "den"], ["little", "lille"], ["kitten", "kattekilling"]] },
        { th: "nej, hvor er den sød", en: "oh, how sweet it is", gloss: [["oh", "nej"], ["how", "hvor"], ["sweet", "sød"], ["it is", "er den"]] },
      ] },
    ],
    words: [
      { id: "song-kitten", en: "a kitten", th: "En kattekilling." },
      { id: "song-sweet", en: "it is so sweet", th: "Den er så sød." },
      { id: "song-see", en: "look!", th: "Se!" },
    ],
  },
  {
    id: "land",
    title: "Der er et yndigt land",
    titleEn: "There is a lovely country",
    artist: "Adam Oehlenschläger · 1819",
    source: yt("Der er et yndigt land nationalsang"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The national anthem. Other countries sing of battles and blood; the Danes sing about beech trees by the salt eastern shore.",
    sections: [
      { name: "First verse", lines: [
        { th: "der er et yndigt land", en: "there is a lovely country", gloss: [["there is", "der er"], ["a", "et"], ["lovely", "yndigt"], ["country", "land"]] },
        { th: "det står med brede bøge", en: "it stands with broad beech trees", gloss: [["it stands", "det står"], ["with", "med"], ["broad", "brede"], ["beech trees", "bøge"]] },
        { th: "nær salten østerstrand", en: "near the salty eastern shore", gloss: [["near", "nær"], ["salty", "salten"], ["eastern shore", "østerstrand"]] },
        { th: "det bugter sig i bakke, dal", en: "it winds through hill and valley", gloss: [["it winds", "det bugter sig"], ["through", "i"], ["hill", "bakke"], ["valley", "dal"]] },
        { th: "det hedder gamle Danmark", en: "it is called old Denmark", gloss: [["it is called", "det hedder"], ["old", "gamle"], ["Denmark", "Danmark"]] },
        { th: "og det er Frejas sal", en: "and it is Freja’s hall", gloss: [["and", "og"], ["it is", "det er"], ["Freja’s", "Frejas"], ["hall", "sal"]] },
      ] },
    ],
    words: [
      { id: "song-country", en: "a country", th: "Et land." },
      { id: "song-beech", en: "a beech tree", th: "En bøg." },
      { id: "song-old", en: "old Denmark", th: "Gamle Danmark." },
      { id: "song-hill", en: "a hill", th: "En bakke." },
    ],
  },
  {
    id: "jul",
    title: "Højt fra træets grønne top",
    titleEn: "High from the green top of the tree",
    artist: "Peter Faber · 1848",
    source: yt("Højt fra træets grønne top julesang"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "What a Danish family sings on Christmas Eve while walking hand in hand around the tree.",
    sections: [
      { name: "First lines", lines: [
        { th: "højt fra træets grønne top", en: "high from the green top of the tree", gloss: [["high", "højt"], ["from", "fra"], ["green", "grønne"], ["top", "top"], ["of the tree", "træets"]] },
        { th: "stråler juleglansen", en: "shines the Christmas glow", gloss: [["shines", "stråler"], ["the Christmas glow", "juleglansen"]] },
        { th: "spillemand, spil lystigt op", en: "fiddler, play a merry tune", gloss: [["fiddler", "spillemand"], ["play", "spil"], ["merry", "lystigt"]] },
        { th: "nu begynder dansen", en: "now the dance begins", gloss: [["now", "nu"], ["the dance", "dansen"], ["begins", "begynder"]] },
      ] },
    ],
    words: [
      { id: "song-tree", en: "the tree", th: "Træet." },
      { id: "song-green", en: "green", th: "Grøn." },
      { id: "song-dance", en: "the dance begins", th: "Dansen begynder." },
    ],
  },
  {
    id: "salme",
    title: "Herren er min hyrde",
    titleEn: "The Lord is my shepherd",
    artist: "Psalm 23 · after the old Danish Bible",
    source: yt("Herren er min hyrde salme 23"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Psalm 23:1, in the solemn old words of the Danish Bible.",
    sections: [
      { name: "Verse 1", lines: [
        { th: "Herren er min hyrde", en: "the Lord is my shepherd", gloss: [["the Lord", "Herren"], ["is", "er"], ["my", "min"], ["shepherd", "hyrde"]] },
        { th: "mig skal intet fattes", en: "I shall lack nothing", gloss: [["I", "mig"], ["shall", "skal"], ["lack", "fattes"], ["nothing", "intet"]] },
      ] },
    ],
    words: [
      { id: "song-lord", en: "the Lord", th: "Herren." },
      { id: "song-shepherd", en: "a shepherd", th: "En hyrde." },
      { id: "song-nothing", en: "nothing", th: "Intet." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
