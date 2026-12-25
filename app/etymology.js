// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Danish, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "godmorgen": { en: "good morning", parts: [["god", null, "good"], ["morgen", null, "morning"]] },
  "farvel": { en: "goodbye", parts: [["far", null, "fare, travel"], ["vel", null, "well"]], note: "Fare well, exactly as in English." },
  "undskyld": { en: "excuse me, sorry", parts: [["und", null, "un-, away"], ["skyld", null, "blame"]], note: "Take the blame off me." },
  "selvfølgelig": { en: "of course", parts: [["selv", null, "self"], ["følge", null, "to follow"], ["lig", null, "-ly"]], note: "It follows by itself." },
  "velkommen": { en: "welcome", parts: [["vel", null, "well"], ["kommen", null, "come"]] },
  "halvtreds": { en: "fifty", parts: [["halv", null, "half"], ["tredje", null, "third"], ["sinde", null, "times"], ["tyve", null, "twenty"]], note: "Short for halvtredsindstyve: half-third times twenty, two and a half times twenty." },
  "tres": { en: "sixty", parts: [["tre", null, "three"], ["sinde", null, "times"], ["tyve", null, "twenty"]], note: "Short for tresindstyve: three times twenty. In the same way firs is eighty, four times twenty." },
  "kroner": { en: "kroner, Danish money", parts: [["krone", null, "a crown"]] },
  "kontanter": { en: "cash", parts: [["contant", null, "ready, counted (from Italian)"]] },
  "smørrebrød": { en: "open sandwiches", parts: [["smør", null, "butter"], ["brød", null, "bread"]], note: "Butter bread." },
  "rugbrød": { en: "rye bread", parts: [["rug", null, "rye"], ["brød", null, "bread"]] },
  "kanelsnegl": { en: "a cinnamon roll", parts: [["kanel", null, "cinnamon"], ["snegl", null, "a snail"]], note: "A cinnamon snail." },
  "grøntsager": { en: "vegetables", parts: [["grønt", null, "green"], ["sager", null, "things"]], note: "Green things." },
  "velbekomme": { en: "enjoy your meal", parts: [["vel", null, "well"], ["bekomme", null, "to suit, to do you good"]], note: "May it do you good." },
  "morgenmad": { en: "breakfast", parts: [["morgen", null, "morning"], ["mad", null, "food"]] },
  "håndklæde": { en: "a towel", parts: [["hånd", null, "a hand"], ["klæde", null, "a cloth"]] },
  "køkkenet": { en: "the kitchen", parts: [["køkken", null, "a kitchen"], ["et", null, "the"]] },
  "stationen": { en: "the station", parts: [["station", null, "a station"], ["en", null, "the"]] },
  "stoppestedet": { en: "the bus stop", parts: [["stoppe", null, "to stop"], ["sted", null, "a place (English stead)"], ["et", null, "the"]] },
  "udgangen": { en: "the exit", parts: [["ud", null, "out"], ["gang", null, "a going"], ["en", null, "the"]] },
  "indgangen": { en: "the entrance", parts: [["ind", null, "in"], ["gang", null, "a going"], ["en", null, "the"]] },
  "københavn": { en: "Copenhagen", parts: [["køb", null, "trade, buying (English cheap)"], ["mand", null, "a man"], ["havn", null, "a harbour"]], note: "The merchants’ harbour. English cheap comes from the same word for trade." },
  "danmark": { en: "Denmark", parts: [["dan", null, "the Danes"], ["mark", null, "a borderland, a field"]] },
  "mormor": { en: "grandmother: mother’s mother", parts: [["mor", null, "mother"], ["mor", null, "mother"]] },
  "søskende": { en: "brothers and sisters", parts: [["søster", null, "a sister"], ["skende", null, "(an old ending for a group)"]], note: "One word for them all; English once had siblings for that." },
  "forældre": { en: "parents", parts: [["for", null, "before"], ["ældre", null, "older"]], note: "The older ones who came before." },
  "fodbold": { en: "football", parts: [["fod", null, "a foot"], ["bold", null, "a ball"]] },
  "mandag": { en: "Monday", parts: [["måne", null, "the moon"], ["dag", null, "a day"]] },
  "tirsdag": { en: "Tuesday", parts: [["Tyr", null, "the god of war"], ["dag", null, "a day"]], note: "English Tuesday is named for him too: Tiw." },
  "onsdag": { en: "Wednesday", parts: [["Odin", null, "the chief of the gods"], ["dag", null, "a day"]], note: "English Wednesday has his English name, Woden." },
  "torsdag": { en: "Thursday", parts: [["Thor", null, "the god of thunder"], ["dag", null, "a day"]] },
  "fredag": { en: "Friday", parts: [["Frigg", null, "Odin’s wife"], ["dag", null, "a day"]] },
  "lørdag": { en: "Saturday", parts: [["løg", null, "a bath (old Danish)"], ["dag", null, "a day"]], note: "Washing day." },
  "eftermiddagen": { en: "the afternoon", parts: [["efter", null, "after"], ["middag", null, "noon, dinner"], ["en", null, "the"]] },
  "øjeblik": { en: "a moment", parts: [["øje", null, "an eye"], ["blik", null, "a glance"]], note: "English has the same picture: in the blink of an eye." },
  "bekymret": { en: "worried", parts: [["kummer", null, "grief"]] },
  "sygehus": { en: "a hospital", parts: [["syg", null, "sick"], ["hus", null, "a house"]] },
  "havfrue": { en: "a mermaid", parts: [["hav", null, "the sea"], ["frue", null, "a lady"]] },
  "gudskelov": { en: "thank goodness", parts: [["Gud", null, "God"], ["ske", null, "be done"], ["lov", null, "praise"]], note: "God be praised." },
  "fødselsdagen": { en: "the birthday", parts: [["fødsel", null, "birth"], ["dag", null, "a day"], ["en", null, "the"]] },
  "yndlingsby": { en: "favourite city", parts: [["yndling", null, "a darling, a favourite"], ["by", null, "a town"]] },
  "anderledes": { en: "different", parts: [["anden", null, "other"], ["ledes", null, "in a way"]] },
  "værelse": { en: "a room", parts: [["være", null, "to be"], ["else", null, "(makes a thing of it)"]], note: "A place to be." },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "hus", en: "house", words: [["hus", null, "a house"], ["sygehus", null, "a hospital"], ["rådhus", null, "a town hall"], ["varehus", null, "a department store: a goods house"]] },
  { root: "hv = wh", en: "English wh", words: [["hvad", null, "what"], ["hvem", null, "who"], ["hvor", null, "where"], ["hvid", null, "white"], ["hval", null, "a whale"], ["hvede", null, "wheat"]] },
  { root: "k = ch", en: "English ch", words: [["kirke", null, "a church"], ["kind", null, "a cheek"], ["kylling", null, "a chicken"], ["kiste", null, "a chest"]] },
  { root: "sk = sh", en: "English sh", words: [["skib", null, "a ship"], ["sko", null, "a shoe"], ["skjorte", null, "a shirt"], ["fisk", null, "a fish"], ["skinne", null, "to shine"]] },
  { root: "t, d = th", en: "English th", words: [["tre", null, "three"], ["ting", null, "a thing"], ["tænke", null, "to think"], ["tak", null, "thanks"], ["tag", null, "a roof (thatch)"], ["fjer", null, "a feather"]] },
  { root: "gang", en: "a going", words: [["udgang", null, "an exit"], ["indgang", null, "an entrance"], ["gangen", null, "the corridor"], ["en gang til", null, "one more time"]] },
  { root: "mad", en: "food", words: [["mad", null, "food"], ["morgenmad", null, "breakfast"], ["aftensmad", null, "dinner"], ["madpakke", null, "a packed lunch"], ["lave mad", null, "to cook"]] },
  { root: "hygge", en: "cosiness", words: [["hygge", null, "cosy time together"], ["hyggelig", null, "cosy, nice"], ["hygger", null, "has a cosy time"], ["uhyggelig", null, "creepy: un-cosy"]] },
  { root: "by", en: "a town", words: [["by", null, "a town"], ["Derby", null, "Derby: deer town"], ["Grimsby", null, "Grimsby: Grim’s town"], ["Whitby", null, "Whitby: white town"], ["landsby", null, "a village: a country town"]] },
  { root: "-lig", en: "English -ly", words: [["hyggelig", null, "nice"], ["dejlig", null, "lovely"], ["daglig", null, "daily"], ["venlig", null, "friendly"], ["farlig", null, "dangerous"]] },
  { root: "u-", en: "English un-", words: [["uvenlig", null, "unfriendly"], ["umulig", null, "impossible"], ["usikker", null, "unsure"], ["ulykke", null, "an accident: un-luck"]] },
  { root: "hav", en: "the sea", words: [["hav", null, "the sea"], ["havn", null, "a harbour"], ["havfrue", null, "a mermaid"], ["Vesterhavet", null, "the North Sea: the western sea"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
