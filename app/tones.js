// Danish's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Danish builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Danish, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'en', title: 'The is an ending', note: 'A comes in front, the goes on the end: en bil, a car; bilen, the car.',
      words: [W('en bil', 'a car'), W('bilen', 'the car'), W('en by', 'a town'), W('byen', 'the town'), W('en dag', 'a day'), W('dagen', 'the day')] },
    { key: 'et', title: 'Words with et', note: 'Some words take et instead of en. Then the is et on the end, with a soft d for its t.',
      words: [W('et hus', 'a house'), W('huset', 'the house'), W('et tog', 'a train'), W('toget', 'the train'), W('et værelse', 'a room'), W('værelset', 'the room')] },
    { key: 'many', title: 'More than one', note: 'Mostly er or e. The many adds ne.',
      words: [W('biler', 'cars'), W('bilerne', 'the cars'), W('dage', 'days'), W('dagene', 'the days'), W('børn', 'children'), W('børnene', 'the children')] },
    { key: 'now', title: 'Now is an r', note: 'Add r and you have the now form, the same for I, you, she, we and they.',
      words: [W('tale', 'to speak'), W('taler', 'speak, speaks'), W('spise', 'to eat'), W('spiser', 'eat, eats'), W('bo', 'to live'), W('bor', 'live, lives')] },
    { key: 'past', title: 'Yesterday', note: 'The past ends in ede or te.',
      words: [W('arbejder', 'work'), W('arbejdede', 'worked'), W('spiser', 'eat'), W('spiste', 'ate'), W('bor', 'live'), W('boede', 'lived')] },
    { key: 'strong', title: 'Yesterday, the old way', note: 'The most common verbs change inside, often just as in English.',
      words: [W('drikker', 'drink'), W('drak', 'drank'), W('ser', 'see'), W('så', 'saw'), W('går', 'go'), W('gik', 'went')] },
    { key: 'adj', title: 'Words that describe', note: 'Nothing for en words, t for et words, e for many.',
      words: [W('en stor bil', 'a big car'), W('et stort hus', 'a big house'), W('store huse', 'big houses'), W('en god dag', 'a good day'), W('et godt museum', 'a good museum'), W('gode dage', 'good days')] },
    { key: 'my', title: 'My', note: 'My matches the thing: min, mit, mine.',
      words: [W('min bil', 'my car'), W('mit hus', 'my house'), W('mine børn', 'my children'), W('din bil', 'your car'), W('dit hus', 'your house'), W('dine børn', 'your children')] },
    { key: 'ask', title: 'Asking and saying no', note: 'To ask, the verb goes first. To say no, put ikke after it.',
      words: [W('du taler', 'you speak'), W('taler du?', 'do you speak?'), W('du taler ikke', 'you don’t speak'), W('taler du ikke?', 'don’t you speak?')] },
    { key: 'second', title: 'The verb comes second', note: 'Start with anything you like: the verb still comes second.',
      words: [W('jeg arbejder i dag', 'I’m working today'), W('i dag arbejder jeg', 'today I’m working'), W('jeg kommer på lørdag', 'I’m coming on Saturday'), W('på lørdag kommer jeg', 'on Saturday I’m coming')] },
    { key: 'compound', title: 'Words in a row', note: 'Danish writes short words together into long ones. The last piece is the thing itself.',
      words: [W('syg', 'sick'), W('sygehus', 'a hospital: a sick house'), W('lufthavn', 'an airport: an air harbour'), W('børnehave', 'a kindergarten: a children’s garden'), W('køleskab', 'a fridge: a cooling cupboard')] },
    { key: 'small', title: 'Small words that swallow letters', note: 'The words you hear most are said shorter than they are written.',
      words: [W('jeg', 'I'), W('det', 'it'), W('og', 'and'), W('mig', 'me'), W('dig', 'you'), W('har', 'have')] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'len-1', kind: 'len', title: 'læse or læsse', words: [W('læse', 'to read'), W('læsse', 'to load')] },
    { key: 'len-2', kind: 'len', title: 'hvile or ville', words: [W('hvile', 'to rest'), W('ville', 'wanted to')] },
    { key: 'round-1', kind: 'round', title: 'bi or by', words: [W('bi', 'a bee'), W('by', 'a town')] },
    { key: 'round-2', kind: 'round', title: 'lus or lys', words: [W('lus', 'a louse'), W('lys', 'a light')] },
    { key: 'round-3', kind: 'round', title: 'bor or bur', words: [W('bor', 'lives'), W('bur', 'a cage')] },
    { key: 'stoed-1', kind: 'stoed', title: 'hun or hund', words: [W('hun', 'she'), W('hund', 'a dog')] },
    { key: 'stoed-2', kind: 'stoed', title: 'mor or mord', words: [W('mor', 'mum'), W('mord', 'a murder')] },
    { key: 'stoed-3', kind: 'stoed', title: 'man or mand', words: [W('man', 'one, people'), W('mand', 'a man')] },
    { key: 'oe-1', kind: 'oe', title: 'dør or dyr', words: [W('dør', 'a door'), W('dyr', 'an animal')] },
    { key: 'oe-2', kind: 'oe', title: 'får or før', words: [W('får', 'gets; a sheep'), W('før', 'before')] },
    { key: 'oe-3', kind: 'oe', title: 'bær or bår', words: [W('bær', 'berries'), W('bår', 'a stretcher')] },
    { key: 'oe-4', kind: 'oe', title: 'øl or ål', words: [W('øl', 'beer'), W('ål', 'an eel')] },
    { key: 'soft-1', kind: 'soft', title: 'mad or mal', words: [W('mad', 'food'), W('mal', 'paint!')] },
    { key: 'soft-2', kind: 'soft', title: 'hvid or hvil', words: [W('hvid', 'white'), W('hvil', 'rest!')] },
    { key: 'soft-3', kind: 'soft', title: 'bad or bal', words: [W('bad', 'a bath'), W('bal', 'a ball, a dance')] },
    { key: 'soft-4', kind: 'soft', title: 'sød or søl', words: [W('sød', 'sweet'), W('søl', 'a mess')] },
  ];
  const KINDS = { len: 'long or short', round: 'i or y, u or y, o or u', stoed: 'with or without the catch', oe: 'ø, æ, å', soft: 'soft d or l' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
