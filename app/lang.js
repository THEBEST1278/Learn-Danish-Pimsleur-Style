// The language this app teaches: Danish, said the way people talk in Copenhagen and on the radio.
// Everything the engine (app.js) needs to know about it is here.
//
// Danish is written one way and said another, so the pronunciation guide is a list: GUIDE below has every
// word of the course, and rules only step in for a word that is missing.
//   å is aw, ø is ö (say ay with rounded lips), y is ü (say ee with rounded lips), æ is e, ej and eg are igh,
//   av is ow, dh is the soft d (th of this, tongue down), a weak e is uh, and a weak er is only ah.
//   The stressed syllable is in capitals: tak for maden tahk for MA-dhuhn.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  const GUIDE = {
    "a": "ah", "aarhus": "OR-hoos", "adresse": "a-DRES-uh", "af": "a", "aften": "AHF-tuhn",
    "aftenen": "AHF-tuh-nuhn", "aftensmad": "AHF-tuhns-madh", "aj": "igh", "allergisk": "a-LER-geesk",
    "alligevel": "a-LEE-vel", "alt": "alt", "ambulance": "ahm-boo-LAHNG-suh", "amen": "AH-men",
    "anbefale": "AN-buh-fay-luh", "anden": "AN-uhn", "anderledes": "AN-uh-lay-dhuhs", "andet": "AN-uhdh",
    "aner": "AY-nah", "anna": "A-na", "apoteket": "a-poh-TAY-kuhdh", "arbejde": "AH-bigh-duh",
    "arbejdede": "AH-bigh-duh-dhuh", "arbejder": "AH-bigh-dah", "arbejdet": "AH-bigh-duhdh", "at": "a", "av": "ow",
    "bad": "badh", "bagefter": "BAY-ef-tah", "bakke": "BAH-guh", "bal": "bal", "bam": "bahm", "bange": "BAHNG-uh",
    "bank": "bahnk", "banken": "BAHN-kuhn", "bare": "BAH-ah", "bede": "BAY-dhuh", "beder": "BAY-dhah",
    "bedre": "BEDH-ruh", "bedring": "BEDH-ring", "bedst": "best", "bedste": "BES-tuh", "begynder": "buh-GÜN-ah",
    "bekomme": "buh-KOM-uh", "bekymret": "buh-KÜM-ruhdh", "besked": "buh-SKAYDH", "bestilt": "buh-STILT",
    "betale": "buh-TAY-luh", "betyder": "buh-TÜ-dhah", "bi": "bee", "bibelen": "BEE-bluhn", "bil": "beel",
    "bilen": "BEE-luhn", "biler": "BEE-lah", "bilerne": "BEE-lah-nuh", "billede": "BIL-uh-dhuh",
    "billeder": "BIL-uh-dhah", "billet": "bee-LET", "billetter": "bee-LE-dah", "billig": "BEE-lee",
    "billigere": "BEE-lee-uh", "billigst": "BEE-leest", "billigt": "BEE-leet", "bim": "bim",
    "biografen": "bee-oh-GRAH-fuhn", "blevet": "BLAY-vuhdh", "blik": "blik", "bliver": "bleer", "blå": "blaw",
    "blæser": "BLAY-sah", "bo": "boh", "boede": "BOH-uh-dhuh", "bog": "baw", "bold": "bolt", "bor": "bor",
    "bord": "bor", "brede": "BRAY-dhuh", "bro": "broh", "bror": "bror", "brug": "broo", "brød": "brödh",
    "bugter": "BOOG-tah", "bum": "boom", "bur": "boor", "bus": "boos", "bussen": "BOO-suhn",
    "butikken": "boo-TEE-kuhn", "by": "bü", "byen": "BÜ-uhn", "bår": "bor", "bær": "bear", "bøg": "bö",
    "bøge": "BÖ-uh", "børn": "börn", "børnehave": "BÖR-nuh-hay-vuh", "børnene": "BÖR-nuh-nuh", "café": "ka-FAY",
    "ch": "C-H", "chef": "shef", "computer": "kom-PYOO-tah", "contant": "kon-TANT", "cykel": "SÜ-guhl",
    "cyklede": "SÜ-kluh-dhuh", "cykler": "SÜ-klah", "d": "day", "dag": "day", "dage": "DAY-uh", "dagen": "DAY-uhn",
    "dagene": "DAY-uh-nuh", "dagens": "DAY-uhns", "dages": "DAY-uhs", "daglig": "DOW-lee", "dal": "dayl",
    "dan": "dan", "danmark": "DAN-mahk", "dannebrog": "DAN-uh-broh", "dansen": "DAN-suhn", "dansk": "dansk",
    "danske": "DAN-skuh", "datter": "DA-dah", "de": "dee", "dejlig": "DIGH-lee", "dejligt": "DIGH-leet",
    "dem": "dem", "den": "den", "der": "dair", "derby": "DAR-bee", "deres": "DAIR-uhs", "derfor": "DAIR-for",
    "det": "day", "dig": "digh", "din": "deen", "dine": "DEE-nuh", "dit": "deet", "drak": "drahk", "drej": "drigh",
    "dreng": "dreng", "drikker": "DREH-gah", "du": "doo", "dyr": "dür", "dyrt": "dürt", "dårlig": "DAW-lee",
    "dårligt": "DAW-leet", "dør": "dör", "e": "ay", "efter": "EF-tah", "eftermiddag": "EF-tah-mi-day",
    "eftermiddagen": "EF-tah-mi-day-uhn", "eg": "ay-GAY", "ej": "igh", "elevatoren": "ay-luh-va-TOH-ruhn",
    "eller": "EL-ah", "ellers": "EL-ahs", "elleve": "EL-vuh", "else": "EL-suh", "elsker": "EL-skah", "en": "ayn",
    "end": "en", "ende": "EN-uh", "engang": "ayn-GAHNG", "engelsk": "ENG-uhlsk", "ens": "ayns", "er": "air",
    "et": "it", "familie": "fa-MEEL-yuh", "fange": "FAHNG-uh", "far": "fah", "faret": "FAH-uhdh",
    "farlig": "FAH-lee", "farmor": "FAH-mor", "farve": "FAH-vuh", "farvel": "fah-VEL", "fattes": "FA-duhs",
    "feber": "FAY-bah", "fejl": "fighl", "fem": "fem", "film": "feelm", "filmen": "FEEL-muhn", "fint": "feent",
    "fire": "FEE-ah", "firs": "feers", "first": "furst", "fisk": "fisk", "fisken": "FIS-kuhn", "fjer": "fyair",
    "fly": "flü", "fod": "fohdh", "fodbold": "FOHDH-bolt", "for": "for", "fordi": "for-DEE", "forkert": "for-KERT",
    "forkølet": "for-KÖ-luhdh", "forsinket": "for-SING-kuhdh", "forstår": "for-STOR", "fortæl": "for-TEL",
    "forældre": "for-EL-druh", "fra": "frah", "fred": "fraydh", "fredag": "FRAY-day", "freja": "FRIGH-a",
    "frejas": "FRIGH-as", "fri": "free", "frigg": "frig", "frikadeller": "fre-ga-DEL-ah", "frue": "FROO-uh",
    "frugt": "froogt", "fyrre": "FÖR-uh", "få": "faw", "fået": "FAW-uhdh", "får": "for", "færgen": "FAIR-wuhn",
    "fødsel": "FÖ-suhl", "fødselsdagen": "FÖ-suhls-day-uhn", "føl": "föl", "følge": "FÖL-yuh", "før": "för",
    "først": "först", "g": "gay", "gamle": "GAHM-luh", "gammel": "GAH-muhl", "gang": "gahng",
    "gangen": "GAHNG-uhn", "gerne": "GAIR-nuh", "gift": "geeft", "giftes": "GEEF-tuhs", "gik": "geek",
    "gjorde": "GYOR-uh", "glad": "gladh", "glas": "glas", "glemt": "glemt", "glædelig": "GLAY-dhuh-lee",
    "go": "goh", "god": "goh", "godaften": "goh-AHF-tuhn", "goddag": "goh-DAY", "gode": "GOH-dhuh",
    "godmorgen": "goh-MORN", "godnat": "goh-NAT", "godt": "got", "grimsby": "GRIMZ-bee", "gråt": "grot",
    "grøn": "grön", "grønne": "GRÖN-uh", "grønt": "grönt", "grøntsager": "GRÖNT-say-ah", "gud": "goodh",
    "gudskelov": "goodh-skuh-LOW", "gul": "gool", "gå": "gaw", "gået": "GAW-uhdh", "går": "gor", "gør": "gör",
    "gøre": "GÖ-ruh", "hallo": "ha-LOH", "halv": "hal", "halvt": "halt", "halvtreds": "hal-TRES", "han": "han",
    "har": "hah", "hav": "how", "have": "hay", "havet": "HAY-vuhdh", "havfrue": "HOW-froo-uh", "havn": "hown",
    "havnen": "HOW-nuhn", "hedder": "HAY-dhah", "hej": "high", "hele": "HAY-luh", "hellere": "HEL-ah",
    "helt": "haylt", "hen": "hen", "hende": "HEN-uh", "her": "hair", "herren": "HAIR-uhn",
    "historie": "his-TOHR-yuh", "hj": "yuh", "hjem": "yem", "hjemme": "YEM-uh", "hjælp": "yelp",
    "hjælpe": "YEL-buh", "hjælpen": "YEL-buhn", "hos": "hohs", "hospital": "hos-pee-TAYL", "hoste": "HOH-stuh",
    "hotel": "hoh-TEL", "hotellet": "hoh-TEL-uhdh", "hovedet": "HOH-uhdh", "hun": "hoon", "hund": "hoon",
    "hundrede": "HOON-uh-dhuh", "hurtig": "HOOR-tee", "hus": "hoos", "huse": "HOO-suh", "huset": "HOO-suhdh",
    "hv": "vuh", "hvad": "vadh", "hval": "vayl", "hvede": "VAY-dhuh", "hvem": "vem", "hver": "vair",
    "hvid": "veedh", "hvil": "veel", "hvile": "VEE-luh", "hvilken": "VIL-kuhn", "hvilket": "VIL-kuhdh",
    "hvis": "vis", "hvor": "vor", "hvordan": "vor-DAN", "hvorfor": "VOR-for", "hvornår": "vor-NOR",
    "hygge": "HÜ-guh", "hyggelig": "HÜ-guh-lee", "hyggeligt": "HÜ-guh-leet", "hygger": "HÜ-gah",
    "hyrde": "HÜR-duh", "hånd": "hon", "håndklæde": "HON-klay-dhuh", "hæveautomat": "HAY-vuh-ow-toh-mat",
    "høj": "hoy", "højere": "HOY-ah", "højre": "HOY-ruh", "højt": "hoyt", "høre": "HÖ-ruh", "hører": "HÖ-rah",
    "i": "ee", "idé": "ee-DAY", "ikke": "IG-uh", "ind": "in", "indgang": "IN-gahng", "indgangen": "IN-gahng-uhn",
    "ingen": "ING-uhn", "intet": "IN-tuhdh", "ja": "ya", "jakob": "YA-kob", "jeg": "yigh", "jensen": "YEN-suhn",
    "jer": "yair", "jesus": "YAY-soos", "jo": "yoh", "jul": "yool", "juleglansen": "YOO-luh-glan-suhn", "k": "kaw",
    "kaffe": "KAH-fuh", "kaffen": "KAH-fuhn", "kage": "KAY-uh", "kan": "ka", "kanel": "ka-NAYL",
    "kanelsnegl": "ka-NAYL-snighl", "kanelsnegle": "ka-NAYL-snigh-luh", "kattekilling": "KA-duh-ki-ling",
    "ked": "kaydh", "keder": "KAY-dhah", "kigger": "KEE-gah", "kilo": "KEE-loh", "kind": "kin",
    "kirke": "KEER-guh", "kirken": "KEER-guhn", "kiste": "KEE-stuh", "kk": "kaw-KAW", "klar": "klah",
    "klokken": "KLO-guhn", "klæde": "KLAY-dhuh", "koden": "KOH-dhuhn", "kold": "kol", "koldt": "kolt",
    "kom": "kom", "komme": "KOM-uh", "kommen": "KOM-uhn", "kommer": "KOM-ah", "kommet": "KOM-uhdh",
    "kone": "KOH-nuh", "kontanter": "kon-TAN-tah", "kontor": "kon-TOHR", "kort": "kort", "kortet": "KOR-duhdh",
    "koster": "KOS-tah", "kristus": "KRIS-toos", "krone": "KROH-nuh", "kroner": "KROH-nah", "kuffert": "KOO-fahd",
    "kummer": "KOM-ah", "kun": "koon", "kunne": "KOO-nuh", "kvart": "kvaht", "kvittering": "kvee-TAY-ring",
    "kylling": "KÜ-ling", "køb": "köb", "københavn": "köb-uhn-HOWN", "kød": "ködh", "køkken": "KÖ-guhn",
    "køkkenet": "KÖ-guh-nuhdh", "køleskab": "KÖ-luh-skayb", "kører": "KÖ-rah", "lad": "ladh", "land": "lan",
    "landsby": "LANS-bü", "lang": "lahng", "langsom": "LAHNG-som", "langsommere": "LAHNG-som-ah",
    "langt": "lahngt", "lav": "layv", "lave": "LAY-vuh", "lavede": "LAY-vuh-dhuh", "laver": "LAY-vah",
    "ld": "el-DAY", "leder": "LAY-dhah", "ledes": "LAY-dhuhs", "ledig": "LAY-dhee", "ledigt": "LAY-dheet",
    "leger": "LIGH-ah", "leje": "LIGH-uh", "levede": "LAY-vuh-dhuh", "lide": "LEE-dhuh", "lidt": "lit",
    "lig": "lee", "lige": "LEE-uh", "ligeud": "lee-uh-OODH", "lille": "LEE-luh", "lines": "LEE-nuhs",
    "london": "LON-don", "lov": "low", "lover": "LAW-vah", "lufthavn": "LOOFT-hown", "lukket": "LOO-guhdh",
    "lus": "loos", "lykkeligt": "LÜ-guh-leet", "lys": "lüs", "lyset": "LÜ-suhdh", "lystigt": "LÜS-teet",
    "lytter": "LÜ-dah", "læge": "LAY-uh", "lægen": "LAY-uhn", "lækker": "LE-gah", "længe": "LENG-uh",
    "lære": "LAY-ruh", "lærer": "LAY-rah", "læse": "LAY-suh", "læser": "LAY-sah", "læsse": "LE-suh",
    "læste": "LAY-stuh", "løbet": "LÖ-buhdh", "løg": "loy", "lørdag": "LÖR-day", "mad": "madh",
    "maden": "MA-dhuhn", "madpakke": "MADH-pah-guh", "mads": "mas", "mal": "mayl", "man": "man", "mand": "man",
    "mandag": "MAN-day", "mange": "MAHNG-uh", "mark": "mahk", "marked": "MAH-guhdh", "maven": "MAY-vuhn",
    "med": "medh", "medicin": "may-dee-SEEN", "meget": "MIGH-uhdh", "men": "men", "mener": "MAY-nah",
    "mennesker": "MEN-uh-skah", "menuen": "may-NÜ-uhn", "mere": "MAY-ah", "mester": "MES-tah", "mette": "ME-duh",
    "middag": "MI-day", "mig": "migh", "min": "meen", "mindre": "MIN-druh", "mine": "MEE-nuh",
    "minutter": "mee-NOO-dah", "mistet": "MIS-tuhdh", "mit": "meet", "mod": "mohdh", "mor": "mor", "mord": "mor",
    "morfar": "MOR-fah", "morgen": "MORN", "morgenen": "MOR-nuhn", "morgenmad": "MORN-madh", "mormor": "MOR-mor",
    "museet": "moo-SAY-uhdh", "museum": "moo-SAY-om", "musik": "moo-SEEK", "musikken": "moo-SEE-kuhn", "må": "maw",
    "måne": "MAW-nuh", "måske": "mo-SKAY", "mælk": "melk", "møde": "MÖ-dhuh", "mødes": "MÖ-dhuhs",
    "mødte": "MÖ-duh", "nat": "nat", "natten": "NA-duhn", "navn": "nown", "navnet": "NOW-nuhdh", "nd": "en-DAY",
    "ned": "naydh", "nej": "nigh", "nemt": "nemt", "ni": "nee", "noget": "NAW-uhdh", "nok": "nok", "nu": "noo",
    "nummer": "NOM-ah", "ny": "nü", "nyhavn": "NÜ-hown", "nyt": "nüt", "nytår": "nüt-OR", "nå": "naw",
    "nær": "nair", "næste": "NES-tuh", "nætter": "NE-dah", "nødder": "NÖ-dhah", "nøgle": "NOY-luh",
    "nøglen": "NOY-luhn", "odin": "OH-din", "og": "aw", "også": "OS-uh", "okay": "oh-KAY", "om": "om",
    "ondt": "ont", "onkel": "ONG-kuhl", "onsdag": "OHNS-day", "op": "op", "os": "os", "otte": "OH-duh", "ov": "ow",
    "over": "OW-ah", "overmorgen": "OW-ah-morn", "p": "pay", "paraply": "pah-ah-PLÜ", "pas": "pas",
    "passe": "PA-suh", "passer": "PA-sah", "peber": "PAY-wah", "penge": "PENG-uh", "pladsen": "PLA-suhn",
    "planer": "PLAY-nah", "pludselig": "PLOO-suh-lee", "politiet": "poh-lee-TEE-uhdh",
    "politistationen": "poh-lee-TEE-sta-shoh-nuhn", "pose": "POH-suh", "pp": "pay-PAY", "problem": "proh-BLAYM",
    "præcis": "pre-SEES", "prøve": "PRÖ-vuh", "pung": "pong", "på": "paw", "påske": "PAW-skuh", "r": "air",
    "rd": "air-DAY", "regn": "righn", "regnede": "RIGH-nuh-dhuh", "regner": "RIGH-nah",
    "regningen": "RIGH-ning-uhn", "regnvejr": "RIGHN-vair", "rent": "raynt", "ret": "ret", "rigtigt": "RIG-teet",
    "ring": "ring", "ringer": "RING-ah", "rolig": "ROH-lee", "rug": "roo", "rugbrød": "ROO-brödh",
    "rådhus": "RAWDH-hoos", "rød": "rödh", "røde": "RÖ-dhuh", "sager": "SAY-ah", "sal": "sayl", "salt": "salt",
    "salten": "SAL-tuhn", "samme": "SAHM-uh", "savner": "SOW-nah", "se": "say", "sejler": "SIGH-lah",
    "seks": "seks", "selv": "sel", "selvfølgelig": "sel-FÖL-lee", "sender": "SEN-ah", "senere": "SAY-nah",
    "sent": "saynt", "ser": "sair", "ses": "says", "sidder": "SI-dhah", "side": "SEE-dhuh", "siden": "SEE-dhuhn",
    "sidst": "sist", "sidste": "SIS-tuh", "sig": "sigh", "siger": "SEE-ah", "signal": "see-NAYL",
    "sikker": "SI-gah", "sikkert": "SI-gahd", "sim-kort": "SIM-kort", "sinde": "SIN-uh", "sj": "sh",
    "skagen": "SKAY-uhn", "skal": "ska", "ske": "skay", "skende": "SKEN-uh", "sket": "skayt", "skete": "SKAY-duh",
    "skib": "skeeb", "skinne": "SKI-nuh", "skinner": "SKI-nah", "skjorte": "SKYOR-duh", "sko": "skoh",
    "skoene": "SKOH-uh-nuh", "skriv": "skreev", "skyld": "skül", "skynd": "skün", "skål": "skawl", "slap": "slahp",
    "slappe": "SLAH-buh", "slik": "slik", "slot": "slot", "sluk": "slook", "sluttede": "SLOO-duh-dhuh",
    "smager": "SMAY-ah", "smuk": "smok", "smukkere": "SMO-gah", "smukt": "smokt", "små": "smaw", "smør": "smör",
    "smørrebrød": "SMÖR-uh-brödh", "snakke": "SNAH-guh", "snegl": "snighl", "sner": "snair", "solen": "SOH-luhn",
    "sommer": "SOM-ah", "song": "song", "sort": "sort", "sov": "sow", "sover": "SOW-ah", "spil": "spil",
    "spillemand": "SPI-luh-man", "spiller": "SPI-lah", "spise": "SPEE-suh", "spiser": "SPEE-sah",
    "spiste": "SPEE-stuh", "spor": "spohr", "stadig": "STAY-dhee", "station": "sta-SHOHN",
    "stationen": "sta-SHOH-nuhn", "sted": "staydh", "stjålet": "STYAW-luhdh", "stop": "stop", "stoppe": "STO-buh",
    "stoppestedet": "STO-buh-stay-dhuhdh", "stor": "stohr", "store": "STOH-ruh", "stort": "stohrt",
    "stråler": "STRAW-lah", "strøm": "ström", "strømmen": "STRÖ-muhn", "studerende": "stoo-DAY-uh-nuh",
    "står": "stor", "større": "STÖR-uh", "størrelse": "STÖR-uhl-suh", "størst": "störst", "sukker": "SO-gah",
    "sulten": "SOOL-tuhn", "super": "SOO-pah", "svært": "svairt", "svømme": "SVÖ-muh", "syg": "sü",
    "sygehus": "SÜ-uh-hoos", "sygehuset": "SÜ-uh-hoo-suhdh", "synes": "süns", "synger": "SÜNG-ah", "syv": "sü-oo",
    "så": "saw", "sådan": "SAW-dan", "sæt": "set", "sød": "södh", "søl": "söl", "søn": "sön", "søndag": "SÖN-day",
    "søndagen": "SÖN-day-uhn", "søren": "SÖ-ruhn", "søskende": "SÖ-skuh-nuh", "søster": "SÖS-tah",
    "søstre": "SÖS-truh", "søvnig": "SÖW-nee", "t": "tay", "tag": "tay", "tage": "tay", "tager": "tah",
    "tak": "tahk", "tale": "TAY-luh", "taler": "TAY-lah", "tante": "TAN-tuh", "taske": "TA-skuh",
    "taxa": "TAHK-sa", "te": "tay", "teen": "TAY-uhn", "telefon": "tay-luh-FOHN", "telefonen": "tay-luh-FOH-nuhn",
    "telefonnummer": "tay-luh-FOHN-nom-ah", "thor": "tor", "ti": "tee", "tid": "teedh", "til": "til",
    "tilbage": "til-BAY-uh", "tilbud": "TIL-boodh", "tillykke": "ti-LÜ-guh", "time": "TEE-muh", "timer": "TEE-mah",
    "ting": "ting", "tirsdag": "TEERS-day", "tjekke": "TYE-guh", "to": "toh", "tog": "tow", "toget": "TOW-uhdh",
    "toilettet": "toh-a-LE-duhdh", "tolv": "tol", "tomater": "toh-MAY-dah", "tomaterne": "toh-MAY-dah-nuh",
    "top": "top", "torsdag": "TORS-day", "torvet": "TOR-vuhdh", "travlt": "trowlt", "tre": "tray",
    "tredive": "TREDH-vuh", "tredje": "TREDH-yuh", "tres": "tres", "tro": "troh", "tror": "trohr",
    "træet": "TRAY-uhdh", "træets": "TRAY-uhdhs", "træt": "tret", "tt": "tay-TAY", "tur": "toor",
    "turist": "too-REEST", "tusind": "TOO-suhn", "tyr": "tür", "tyve": "TÜ-vuh", "tænke": "TENG-kuh", "tæt": "tet",
    "tør": "tör", "tørstig": "TÖR-stee", "u": "oo", "ud": "oodh", "uden": "OO-dhuhn", "udgang": "OODH-gahng",
    "udgangen": "OODH-gahng-uhn", "udsalg": "OODH-sal", "uge": "OO-uh", "uger": "OO-ah",
    "uhyggelig": "oo-HÜ-guh-lee", "ulykke": "OO-lü-guh", "umulig": "oo-MOO-lee", "und": "on",
    "undskyld": "ON-skül", "usa": "oo-es-AY", "usikker": "OO-si-gah", "uvenlig": "oo-VEN-lee", "vand": "van",
    "vandet": "VAN-uhdh", "var": "vah", "varehus": "VAH-uh-hoos", "varm": "vahm", "varmen": "VAH-muhn",
    "varmt": "vahmt", "ved": "vaydh", "vegetar": "vay-guh-TAH", "vej": "vigh", "vejen": "VIGH-uhn",
    "vejret": "VAIR-uhdh", "veksle": "VEK-sluh", "vel": "vel", "velbekomme": "vel-buh-KOM-uh",
    "velkommen": "VEL-kom-uhn", "velsigne": "vel-SEE-nuh", "ven": "ven", "veninde": "ven-IN-uh",
    "venlig": "VEN-lee", "venstre": "VEN-struh", "venter": "VEN-tah", "verse": "VERS",
    "vesterhavet": "VES-tah-hay-vuhdh", "vi": "vee", "vigtigt": "VIG-teet", "vil": "vil", "vild": "veel",
    "ville": "VIL-uh", "vinter": "VIN-tah", "virkelig": "VEER-guh-lee", "virker": "VEER-gah", "vise": "VEE-suh",
    "vores": "VOR-uhs", "vred": "vraydh", "vågn": "vown", "væk": "vek", "vær": "vair", "være": "VAIR-uh",
    "værelse": "VAIR-uhl-suh", "værelset": "VAIR-uhl-suhdh", "været": "VAIR-uhdh", "værsgo": "vairs-GOH",
    "weekenden": "WEEK-en-duhn", "whitby": "WIT-bee", "wienerbrød": "VEE-nah-brödh", "wifi": "WIGH-figh",
    "wow": "wow", "y": "ü", "yndigt": "ÜN-deet", "yndling": "ÜNG-ling", "yndlingsby": "ÜNG-lings-bü", "å": "aw",
    "åbent": "AW-buhnt", "åh": "aw", "ål": "awl", "år": "or", "æ": "e", "æble": "EH-bluh", "æg": "eg",
    "ældre": "EL-druh", "ø": "ö", "øj": "oy", "øje": "OY-uh", "øjeblik": "OY-uh-blik", "øl": "öl",
    "østerstrand": "ÖS-tah-strahn",
  };
  const V = { a: 'a', e: 'e', i: 'i', o: 'o', u: 'oo', y: 'ü', 'æ': 'e', 'ø': 'ö', 'å': 'aw', 'é': 'ay' };
  function guess(w) {
    const t0 = w.replace(/^hv/, 'v').replace(/^(hj|gj)/, 'j').replace(/sj/g, '§').replace(/([nlr])d$/, '$1').replace(/ig$/, 'i').replace(/(ej|eg(?=n))/g, '¤').replace(/av/g, '¥');
    const syl = t0.match(/[^aeiouyæøåé¤¥]*[aeiouyæøåé¤¥](?:[^aeiouyæøåé¤¥]+$|[^aeiouyæøåé¤¥](?=[^aeiouyæøåé¤¥]))?/g) || [t0];
    return syl.map((x, i) => {
      const last = i > 0 && i === syl.length - 1;
      let t = last ? x.replace(/er$/, 'AH').replace(/et$/, 'UHdh') : x;
      t = t.replace(/[aeiouyæøåé]/g, c => (c === 'e' && i > 0 ? 'UH' : V[c].toUpperCase())).replace(/¤/g, 'igh').replace(/¥/g, 'ow').replace(/j/g, 'y').replace(/§/g, 'sh');
      return syl.length > 1 && i === 0 ? upper(t) : lower(t);
    }).join('-');
  }
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    const w = lower(wd);
    if (GUIDE[w]) return GUIDE[w];
    return w.split('-').filter(Boolean).map(p => GUIDE[p] || guess(p)).join('-');
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/da.py reads this list too.
  const NAMES = ['mads', 'freja', 'frejas', 'anna', 'søren', 'line', 'lines', 'jensen', 'danmark', 'københavn', 'aarhus', 'skagen', 'nyhavn', 'usa', 'london', 'gud', 'jesus', 'kristus', 'bibelen', 'jakob', 'herren', 'odin', 'thor', 'tyr', 'frigg', 'vesterhavet', 'derby', 'grimsby', 'whitby', 'dan'];
  const LET = 'A-Za-zÅÄÖÆØåäöæøéü';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'da',
    bcp47: 'da-DK',
    name: 'Danish',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Jeppe and Christel, until native
    // recordings replace them).
    speakers: { male: 'Mads', female: 'Freja' },
    testPhrase: 'Hej! Hvordan går det?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-danish-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['ng']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Danish sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZÅÄÖÆØ]/.test(w) && !NAMES.includes(bare) && !/^[A-ZÅÄÖÆØ]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Danish does not change for a man or a woman, speaking or spoken to. The forms below are kept for
    // the learner's own name in the lessons ({Mads|Freja}).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
