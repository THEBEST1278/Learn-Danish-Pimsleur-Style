// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Danish, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["Hej! Hvad hedder du?", "Hello! What's your name?"], ["Jeg hedder Søren.", "My name is Søren."], ["Det går fint, tak.", "Thank you, I'm fine."], ["Godnat, mor!", "Good night, mum."]),
  S("getting-by", ["Jeg taler engelsk.", "I speak English."], ["Jeg taler ikke dansk.", "I don't speak Danish."], ["En gang til, langsommere, tak.", "Once more, slower, please."], ["Forstår du det?", "Do you understand?"]),
  S("numbers", ["Jeg er tyve.", "I'm twenty."], ["Hvor mange? Fem?", "How many? Five?"], ["Tre og fire er syv.", "Three and four is seven."], ["Hundrede og en.", "A hundred and one."]),
  S("money", ["Det er meget billigt.", "This is very cheap."], ["Jeg har ikke noget kort.", "I don't have a card."], ["Halvtreds kroner.", "Fifty kroner."], ["Hvad koster den?", "How much is that one?"]),
  S("want-have-can", ["Jeg vil ikke have kaffe.", "I don't want coffee."], ["Har du tid?", "Do you have time?"], ["Jeg skal hjem nu.", "I have to go home now."], ["Jeg kan godt lide te.", "I like tea."]),
  S("question-words", ["Hvor er han?", "Where is he?"], ["Hvad er det der?", "What is that there?"], ["Hvorfor går du?", "Why are you leaving?"], ["Hvornår går du?", "When are you leaving?"]),
  S("cafe", ["To kaffe, tak.", "Two coffees, please."], ["Kaffen er kold.", "The coffee is cold."], ["Ingen sukker, tak.", "No sugar, please."], ["Teen er god.", "The tea is good."]),
  S("food", ["Jeg spiser ikke fisk.", "I don't eat fish."], ["Fisken er meget god.", "The fish is very good."], ["Lidt mere rugbrød, tak.", "A little more rye bread, please."], ["Jeg kan godt lide slik.", "I like sweets."]),
  S("market", ["Hvad koster tomaterne?", "How much are the tomatoes?"], ["Har I den i rød?", "Do you have it in red?"], ["Jeg tager den der.", "I'll take that one."], ["Har butikken åbent i morgen?", "Is the shop open tomorrow?"]),
  S("directions", ["Kirken er tæt på.", "The church is nearby."], ["Drej til højre, og så ligeud.", "Turn right, then go straight."], ["Stationen er langt væk.", "The station is far away."], ["Ikke der: her.", "Not there: here."]),
  S("transport", ["Kører bussen til Aarhus?", "Does the bus go to Aarhus?"], ["Hvornår kommer toget?", "When will the train come?"], ["Ti minutter på cykel.", "Ten minutes by bicycle."], ["Stop der, tak.", "Stop there, please."]),
  S("airport", ["Mit fly går i morgen.", "My flight is tomorrow."], ["Jeg er her en uge.", "I'll be here a week."], ["Hvor er min kuffert?", "Where is my suitcase?"], ["Jeg er ikke her på arbejde.", "I haven't come for work."]),
  S("hotel", ["Værelset er meget lille.", "The room is very small."], ["Hvor er nøglen?", "Where is the key?"], ["Er der varmt vand?", "Is there hot water?"], ["Et værelse til to nætter, tak.", "A room for two nights, please."]),
  S("about-you", ["Jeg bor i København.", "I live in Copenhagen."], ["Er du studerende?", "Are you a student?"], ["Jeg elsker dansk.", "I love Danish."], ["Er du gift?", "Are you married?"]),
  S("family", ["Min far er læge.", "My dad is a doctor."], ["Jeg har ingen søster.", "I don't have a sister."], ["Det er min bror.", "This is my brother."], ["Hvor er mormor?", "Where is grandma?"]),
  S("free-time", ["Jeg går en tur hver dag.", "I go for a walk every day."], ["Kan du svømme?", "Do you know how to swim?"], ["Jeg kan ikke lide fodbold.", "I don't like football."], ["Skal vi høre musik?", "Shall we listen to music?"]),
  S("days", ["Det er fredag i dag.", "Today is Friday."], ["Jeg har ikke fri i morgen.", "I'm not off tomorrow."], ["Jeg arbejder om morgenen.", "I work in the morning."], ["Vi ses i overmorgen.", "See you the day after tomorrow."]),
  S("telling-time", ["Klokken er to nu.", "It's two o'clock now."], ["Toget kører halv fem.", "The train leaves at half past four."], ["Jeg kommer om ti minutter.", "I'm coming in ten minutes."], ["Det er sent, så går vi.", "It's late, let's go."]),
  S("weather", ["Det var meget koldt i går.", "It was very cold yesterday."], ["Det bliver regn i morgen.", "It will rain tomorrow."], ["Solen skinner ikke nu.", "The sun isn't shining now."], ["Jeg kan godt lide regn.", "I like the rain."]),
  S("feelings", ["Er du træt?", "Are you tired?"], ["Jeg har ikke travlt i dag.", "I'm not busy today."], ["Jeg er meget bange.", "I'm very scared."], ["Mor er søvnig.", "Mum is sleepy."]),
  S("health", ["Jeg har ikke ondt i maven.", "My stomach doesn't hurt."], ["Hvor er lægen?", "Where is the doctor?"], ["Jeg skal på sygehuset.", "I have to go to the hospital."], ["Har du feber?", "Do you have a fever?"]),
  S("phone", ["Skriv mit telefonnummer.", "Write my phone number."], ["Jeg sender en besked senere.", "I'll send a message later."], ["Jeg kan ikke høre, hvad du siger.", "I can't hear what you're saying."], ["Hvem er det? Søren?", "Who is it? Søren?"]),
  S("city", ["Hvor er kirken?", "Where is the church?"], ["København er en smuk by.", "Copenhagen is a beautiful city."], ["Torvet er tæt på.", "The square is nearby."], ["Man må ikke tage billeder her.", "You can't take photos here."]),
  S("faith", ["Mor tror på Gud.", "Mum believes in God."], ["Det er jul i morgen.", "Tomorrow is Christmas."], ["Kirken er meget smuk.", "The church is very beautiful."], ["Vi går i kirke.", "We're going to church."]),
  S("reactions", ["Virkelig? Super!", "Really? Super!"], ["Sådan er det ikke.", "It's not like that."], ["Åh nej, hvad er der sket?", "Oh no, what happened?"], ["Måske i morgen.", "Maybe tomorrow."]),
  S("home", ["Hvor er køkkenet?", "Where is the kitchen?"], ["Maden er meget god.", "The food is very good."], ["Mit hus er lille.", "My house is small."], ["Kaffen er klar!", "The coffee is ready!"]),
  S("problems", ["Min taske er væk.", "My bag is missing."], ["Ring til politiet!", "Call the police!"], ["Telefonen virker ikke.", "The phone isn't working."], ["Der er ikke noget strøm her.", "There's no power here."]),
  S("opinions", ["Jeg kunne ikke lide det.", "I didn't like that."], ["Dansk er ikke svært.", "Danish isn't difficult."], ["Du har ikke ret.", "You're not right."], ["Det er meget vigtigt.", "This is very important."]),
  S("work", ["Arbejdet begynder klokken otte.", "Work starts at eight."], ["Jeg arbejder ikke i dag.", "I'm not working today."], ["Der er møde klokken to.", "There's a meeting at two."], ["Min chef er meget sød.", "My boss is very nice."]),
  S("describing", ["Værelset er meget stort.", "The room is very big."], ["Min bil er gammel.", "My car is old."], ["Vandet er koldt.", "The water is cold."], ["Huset er rent.", "The house is clean."]),
  S("past", ["I går var jeg på torvet.", "Yesterday I was at the square."], ["Vi spiste fisk.", "We ate fish."], ["Hvor var du?", "Where were you?"], ["Jeg læste en bog.", "I read a book."]),
  S("future", ["Jeg ringer i morgen.", "I'll call tomorrow."], ["Vi tager af sted på lørdag.", "We're leaving on Saturday."], ["Kommer du ikke?", "Won't you come?"], ["Næste år bor jeg i København.", "Next year I'll be living in Copenhagen."]),
  S("doing-now", ["Hvad laver mor?", "What is mum doing?"], ["Jeg hører musik.", "I'm listening to music."], ["Børnene leger.", "The children are playing."], ["Han sover.", "He's sleeping."]),
  S("comparing", ["Det her er billigere.", "This is cheaper."], ["København er størst.", "Copenhagen is the biggest."], ["Min bror er højere end mig.", "My brother is taller than me."], ["De to er ens.", "The two are the same."]),
  S("connectors", ["Jeg er træt, men glad.", "I'm tired, but happy."], ["Det regner, derfor er jeg hjemme.", "It's raining, so I'm at home."], ["Hvis vi har tid, ser vi en film.", "If we have time, we'll see a film."], ["De kommer også.", "They're coming too."]),
  S("story", ["En dag gik en dreng i butikken.", "One day a boy went to the shop."], ["Pludselig gik strømmen.", "Suddenly the power went."], ["Til sidst var alt godt.", "In the end everything was fine."], ["Så kom han hjem.", "Then he came home."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
