// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Danish, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["åbent", null, "Open"],
    ["lukket i dag", null, "Closed today"],
    ["udgang", null, "Exit"],
    ["toilet", null, "Toilet"],
    ["apotek", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Freja introduces herself", kind: "An introduction", lines: [
    ["hej! jeg hedder Freja.", null, "Hello! My name is Freja."],
    ["jeg bor i København.", null, "I live in Copenhagen."],
    ["jeg er tredive, og jeg er lærer.", null, "I'm thirty, and I'm a teacher."],
    ["jeg er gift, og jeg har to børn.", null, "I'm married and I have two children."],
    ["jeg kan godt lide musik.", null, "I like music."],
  ], questions: [
    ["How old is Freja?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["hej! undskyld, jeg kommer for sent.", null, "Hi! Sorry, I'm late."],
    ["det regner meget.", null, "It's raining a lot."],
    ["jeg er i bussen.", null, "I'm on the bus."],
    ["jeg er på caféen om ti minutter.", null, "I'll be at the café in ten minutes."],
    ["jeg er meget sulten! vi ses!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["gå på marked, er du sød.", null, "Please go to the market."],
    ["vi har brug for brød, mælk og æg.", null, "We need bread, milk and eggs."],
    ["og et kilo tomater.", null, "And a kilo of tomatoes."],
    ["køb ikke fisk: det er for dyrt.", null, "Don't buy fish: it's too expensive."],
    ["tak! vi ses i aften.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Aarhus", kind: "A message", lines: [
    ["hej! jeg er i Aarhus nu.", null, "Hi! I'm in Aarhus now."],
    ["det er første gang, jeg er her, og det er meget smukt.", null, "This is my first time here, and it's very beautiful."],
    ["i går var jeg på museum.", null, "Yesterday I went to the museum."],
    ["maden er meget god, og den er billig.", null, "The food is very good, and it's cheap."],
    ["i morgen bliver det regnvejr, derfor bliver jeg på hotellet.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["jeg savner dig!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["hej, skat! hvordan har du det i dag?", null, "Hello, my dear! How are you today?"],
    ["din mor siger, at du har feber.", null, "Your mum says you have a fever."],
    ["drik te, og sov meget.", null, "Drink tea and sleep a lot."],
    ["gå ikke på arbejde i morgen.", null, "Don't go to work tomorrow."],
    ["jeg beder for dig.", null, "I'm praying for you."],
    ["god bedring! Gud velsigne dig!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["en dag gik Anna på marked.", null, "One day Anna went to the market."],
    ["pludselig sagde hun: \"hvor er min pung?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["hun var meget bekymret.", null, "She was very worried."],
    ["en mand sagde: \"er det din pung?\"", null, "A man said: “Is this your wallet?”"],
    ["\"ja! tak!\" sagde Anna.", null, "“Yes! Thank you!” said Anna."],
    ["til sidst var hun glad. \"gudskelov!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Anna go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
