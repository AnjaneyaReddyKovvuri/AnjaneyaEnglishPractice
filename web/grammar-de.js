// German grammar A1–C2 for Word Lab. Fields: id, l level, t title, s summary, x intro paragraphs, tb table {h,r}, r rules, e examples [de,en], q practice (first option is correct; shuffled on screen). **text** = bold.
window.GRAMMAR=[];(function(G){
/* ===================== A1 ===================== */
G.push({id:'a1-pronouns-sein-haben',l:'A1',t:'Personal pronouns, sein and haben',
s:'Who does what, and the two verbs you need every day.',
x:['German has a separate verb form for almost every person. **sein** (to be) and **haben** (to have) are irregular, so learn them by heart first.',
'**du** is informal (friends, family, children). **Sie** with a capital S is the polite "you" for one or more people and always takes the same form as sie (they).'],
tb:{h:['Person','sein','haben'],r:[['ich (I)','bin','habe'],['du (you, informal)','bist','hast'],['er / sie / es (he / she / it)','ist','hat'],['wir (we)','sind','haben'],['ihr (you all, informal)','seid','habt'],['sie / Sie (they / you, polite)','sind','haben']]},
r:['sie (she) takes ist; sie (they) and Sie (you, polite) take sind: the verb tells you which one is meant.','Age uses sein, not haben: **Ich bin 30 Jahre alt.**','Hunger, Durst, Zeit and Angst go with haben: **Ich habe Hunger.**'],
e:[['Ich bin Ingenieur.','I am an engineer.'],['Bist du müde?','Are you tired?'],['Wir haben keine Zeit.','We have no time.'],['Haben Sie einen Moment?','Do you have a moment? (polite)']],
q:[{q:'Ihr ___ sehr nett.',o:['seid','sind','seit'],w:'ihr takes seid. (seit is a preposition: since.)'},
{q:'Er ___ zwei Kinder.',o:['hat','habt','hast'],w:'er / sie / es takes hat.'},
{q:'How do you say "I am 25 years old"?',o:['Ich bin 25 Jahre alt.','Ich habe 25 Jahre alt.','Ich habe 25 Jahre.'],w:'German uses sein for age.'}]});

G.push({id:'a1-present',l:'A1',t:'Present tense of regular verbs',
s:'Take the stem, add the ending.',
x:['Most verbs end in -en in the infinitive (**machen**, **wohnen**). Remove -en to get the stem (mach-, wohn-), then add the ending for the person.','The German present tense covers both "I work" and "I am working", and often the future too: **Morgen arbeite ich.** (I am working tomorrow.)'],
tb:{h:['Person','Ending','wohnen','arbeiten (stem ends in -t)'],r:[['ich','-e','wohne','arbeite'],['du','-st','wohnst','arbeitest'],['er / sie / es','-t','wohnt','arbeitet'],['wir','-en','wohnen','arbeiten'],['ihr','-t','wohnt','arbeitet'],['sie / Sie','-en','wohnen','arbeiten']]},
r:['Stems ending in -t or -d add an extra e: du arbeitest, er findet.','Stems ending in -s, -ß, -z only add -t for du: du heißt, du tanzt.'],
e:[['Ich lerne Deutsch.','I am learning German.'],['Wo wohnst du?','Where do you live?'],['Sie arbeitet in Berlin.','She works in Berlin.'],['Wir spielen am Samstag Fußball.','We play football on Saturday.']],
q:[{q:'Du ___ sehr gut. (arbeiten)',o:['arbeitest','arbeitst','arbeitet'],w:'Stem ends in -t, so add e: du arbeitest.'},
{q:'Wie ___ du? (heißen)',o:['heißt','heißst','heißest'],w:'Stem ends in -ß: du only adds -t.'},
{q:'Wir ___ Kaffee. (trinken)',o:['trinken','trinkt','trinkst'],w:'wir takes -en, same as the infinitive.'}]});

G.push({id:'a1-stem-change',l:'A1',t:'Verbs with a vowel change',
s:'Some verbs change their vowel for du and er/sie/es.',
x:['A group of common irregular verbs change the stem vowel, but **only** in the du and er/sie/es forms. All other forms are regular.'],
tb:{h:['Change','Infinitive','du','er / sie / es'],r:[['e → i','sprechen, essen, helfen, geben','sprichst, isst, hilfst, gibst','spricht, isst, hilft, gibt'],['e → ie','lesen, sehen','liest, siehst','liest, sieht'],['a → ä','fahren, schlafen, tragen','fährst, schläfst, trägst','fährt, schläft, trägt'],['au → äu','laufen','läufst','läuft'],['special','nehmen, wissen','nimmst, weißt','nimmt, weiß']]},
r:['ich, wir, ihr, sie keep the normal vowel: ich spreche, wir fahren.','A dictionary lists these verbs as irregular: learn the er-form together with the infinitive (fahren – fährt).'],
e:[['Sprichst du Englisch?','Do you speak English?'],['Er fährt jeden Tag mit dem Bus.','He goes by bus every day.'],['Sie liest gern Krimis.','She likes reading crime novels.'],['Was isst du zum Frühstück?','What do you eat for breakfast?']],
q:[{q:'Mein Bruder ___ zu viel. (schlafen)',o:['schläft','schlaft','schläfst'],w:'a → ä for er/sie/es: er schläft.'},
{q:'Wir ___ nach München. (fahren)',o:['fahren','fähren','fährt'],w:'No vowel change for wir.'},
{q:'___ du das Buch? (nehmen)',o:['Nimmst','Nehmst','Nimmt'],w:'nehmen is special: du nimmst, er nimmt.'}]});

G.push({id:'a1-articles',l:'A1',t:'Noun gender and articles',
s:'der, die, das – and ein, eine.',
x:['Every German noun has a gender: masculine (**der**), feminine (**die**) or neuter (**das**). The gender is mostly not logical, so always learn a noun **with its article**. All nouns are written with a capital letter.','The indefinite article is **ein** (masculine, neuter) and **eine** (feminine). In the plural there is no indefinite article.'],
tb:{h:['','Masculine','Feminine','Neuter','Plural'],r:[['Definite','der Tisch','die Lampe','das Buch','die Bücher'],['Indefinite','ein Tisch','eine Lampe','ein Buch','– Bücher']]},
r:['Feminine: most nouns ending in -ung, -heit, -keit, -schaft, -ion, -tät, -ie (die Zeitung, die Freiheit).','Neuter: -chen and -lein diminutives, -ment, -um, and infinitives used as nouns (das Mädchen, das Essen).','Masculine: days, months, seasons, and most nouns ending in -er for people, -ismus, -ling (der Montag, der Lehrer).','Compound nouns take the gender of the last word: die Haustür (das Haus + die Tür).'],
e:[['Der Kaffee ist heiß.','The coffee is hot.'],['Das ist eine gute Idee.','That is a good idea.'],['Ich habe ein Auto.','I have a car.'],['Die Zeitung liegt auf dem Tisch.','The newspaper is on the table.']],
q:[{q:'___ Wohnung ist groß.',o:['Die','Der','Das'],w:'Wohnung ends in -ung: always feminine.'},
{q:'___ Mädchen spielt im Garten.',o:['Das','Die','Der'],w:'-chen nouns are always neuter, even for a girl.'},
{q:'What is the gender of "Kühlschrank" (Kühl + der Schrank)?',o:['der','die','das'],w:'Compound nouns take the gender of the last part: der Schrank.'}]});

G.push({id:'a1-plural',l:'A1',t:'Plural of nouns',
s:'Five main patterns, and the plural article is always die.',
x:['German plurals are formed in several ways. The article in the plural is always **die**, whatever the gender in the singular. Learn each noun as: article + singular + plural (der Tisch, die Tische).'],
tb:{h:['Pattern','Typical for','Example'],r:[['-e (often with umlaut)','many masculine nouns','der Tisch → die Tische, der Stuhl → die Stühle'],['-(e)n','most feminine nouns','die Lampe → die Lampen, die Frau → die Frauen'],['-er (with umlaut if possible)','many neuter nouns','das Kind → die Kinder, das Buch → die Bücher'],['– (no ending, sometimes umlaut)','nouns in -er, -el, -en, -chen','der Lehrer → die Lehrer, der Apfel → die Äpfel'],['-s','foreign words, nouns ending in a vowel','das Auto → die Autos, das Handy → die Handys']]},
r:['Feminine nouns ending in -in double the n: die Lehrerin → die Lehrerinnen.','Some nouns exist only in the plural: die Leute, die Eltern, die Ferien.'],
e:[['Die Kinder spielen draußen.','The children are playing outside.'],['Ich kaufe drei Äpfel.','I am buying three apples.'],['Die Lehrerinnen sind nett.','The (female) teachers are nice.']],
q:[{q:'Plural of "die Frau":',o:['die Frauen','die Fraus','die Fraue'],w:'Most feminine nouns take -(e)n.'},
{q:'Plural of "das Kind":',o:['die Kinder','die Kinde','die Kinds'],w:'Many neuter nouns take -er.'},
{q:'Plural of "das Foto":',o:['die Fotos','die Foten','die Fotoe'],w:'Foreign words ending in a vowel usually take -s.'}]});

G.push({id:'a1-word-order',l:'A1',t:'Word order: verb in position 2, questions',
s:'The conjugated verb is always the second element in a statement.',
x:['In a German main clause the conjugated verb stands in **position 2**. Position 1 can be the subject, but also a time, place or object. If something else comes first, the subject moves **after** the verb.','In yes/no questions the verb comes **first**. In W-questions the question word comes first and the verb second.'],
tb:{h:['Position 1','Position 2 (verb)','Rest'],r:[['Ich','fahre','morgen nach Hamburg.'],['Morgen','fahre','ich nach Hamburg.'],['Nach Hamburg','fahre','ich morgen.'],['Wann','fährst','du nach Hamburg?'],['—','Fährst','du morgen nach Hamburg?']]},
r:['Question words: wer (who), was (what), wo (where), woher (from where), wohin (where to), wann (when), wie (how), warum (why), wie viel (how much).','A comma-separated "ja" or "nein" does not count as position 1: Ja, ich komme.'],
e:[['Heute habe ich frei.','I have the day off today.'],['Woher kommst du?','Where are you from?'],['Kommst du mit?','Are you coming along?'],['Am Wochenende besuchen wir unsere Eltern.','At the weekend we visit our parents.']],
q:[{q:'Which sentence is correct?',o:['Morgen gehe ich ins Kino.','Morgen ich gehe ins Kino.','Morgen ins Kino ich gehe.'],w:'Time in position 1, verb in position 2, then the subject.'},
{q:'Make a yes/no question: (du / Kaffee / trinken)',o:['Trinkst du Kaffee?','Du trinkst Kaffee?','Kaffee du trinkst?'],w:'Yes/no questions start with the verb.'},
{q:'___ wohnst du? – In Köln.',o:['Wo','Wohin','Woher'],w:'wo asks for a location; wohin for a direction; woher for origin.'}]});

G.push({id:'a1-negation',l:'A1',t:'Negation: nicht and kein',
s:'kein negates nouns with ein or no article; nicht negates everything else.',
x:['Use **kein** for nouns that would have **ein/eine** or no article. kein takes the same endings as ein. Use **nicht** for verbs, adjectives, adverbs, names, and nouns with a definite article.'],
tb:{h:['Positive','Negative'],r:[['Ich habe ein Auto.','Ich habe kein Auto.'],['Ich trinke Kaffee.','Ich trinke keinen Kaffee.'],['Ich komme heute.','Ich komme heute nicht.'],['Das Essen ist gut.','Das Essen ist nicht gut.'],['Ich kenne den Mann.','Ich kenne den Mann nicht.']]},
r:['nicht usually goes to the end of the clause, but before adjectives, prepositional phrases and separable prefixes: Ich wohne nicht in Berlin.','To negate one specific part, put nicht before it: Nicht ich, sondern er hat angerufen.','Answer a negative question with doch to mean "yes": Kommst du nicht? – Doch!'],
e:[['Ich habe keine Zeit.','I have no time.'],['Er spricht nicht schnell.','He does not speak fast.'],['Das ist kein Problem.','That is no problem.'],['Wir fahren nicht nach Italien.','We are not going to Italy.']],
q:[{q:'Ich habe ___ Hunger.',o:['keinen','nicht','kein'],w:'der Hunger, no article → keinen (accusative masculine).'},
{q:'Das Wetter ist ___ schön.',o:['nicht','kein','keine'],w:'An adjective is negated with nicht.'},
{q:'Hast du keine Kinder? – ___, ich habe zwei.',o:['Doch','Ja','Nein'],w:'doch contradicts a negative question.'}]});

G.push({id:'a1-accusative',l:'A1',t:'The accusative case',
s:'The direct object: only the masculine changes.',
x:['The **nominative** is the subject (who does it). The **accusative** is the direct object (what or whom the action is done to). Only **masculine** articles change: der → **den**, ein → **einen**, kein → **keinen**.','Many verbs take an accusative object: haben, brauchen, kaufen, sehen, essen, trinken, suchen, besuchen, es gibt.'],
tb:{h:['','Masculine','Feminine','Neuter','Plural'],r:[['Nominative','der / ein','die / eine','das / ein','die / –'],['Accusative','den / einen','die / eine','das / ein','die / –']]},
r:['Pronouns: ich → mich, du → dich, er → ihn, sie → sie, es → es, wir → uns, ihr → euch, sie/Sie → sie/Sie.','es gibt (there is/are) always takes the accusative: Es gibt einen Park.'],
e:[['Ich brauche einen Stift.','I need a pen.'],['Siehst du den Hund?','Do you see the dog?'],['Wir besuchen ihn morgen.','We are visiting him tomorrow.'],['Hier gibt es keinen Supermarkt.','There is no supermarket here.']],
q:[{q:'Ich kaufe ___ Tisch.',o:['einen','ein','einem'],w:'der Tisch is masculine; direct object → einen.'},
{q:'Kennst du ___? (er)',o:['ihn','er','ihm'],w:'Accusative of er is ihn.'},
{q:'Ich lese ___ Buch.',o:['das','den','dem'],w:'Neuter does not change in the accusative.'}]});

G.push({id:'a1-possessive',l:'A1',t:'Possessive articles',
s:'mein, dein, sein, ihr … with the endings of ein.',
x:['Possessive articles show who something belongs to. They take the **same endings as ein/kein**.'],
tb:{h:['Person','Possessive','Example (nominative)'],r:[['ich','mein','mein Vater, meine Mutter'],['du','dein','dein Haus, deine Stadt'],['er / es','sein','sein Auto, seine Frau'],['sie (she)','ihr','ihr Bruder, ihre Tasche'],['wir','unser','unser Garten, unsere Kinder'],['ihr','euer','euer Lehrer, eure Lehrerin'],['sie / Sie','ihr / Ihr','ihr Haus, Ihre Adresse']]},
r:['euer loses its e when there is an ending: eure, euren.','Accusative masculine: meinen, deinen, seinen …: Ich suche meinen Schlüssel.','sein refers to a masculine or neuter owner, ihr to a feminine owner or "their".'],
e:[['Das ist meine Schwester.','This is my sister.'],['Wo ist dein Handy?','Where is your phone?'],['Sie besucht ihren Opa.','She is visiting her grandpa.'],['Wie ist Ihre Telefonnummer?','What is your phone number? (polite)']],
q:[{q:'Anna sucht ___ Schlüssel. (her key)',o:['ihren','seinen','ihr'],w:'Owner is Anna (feminine) → ihr-; der Schlüssel as object → ihren.'},
{q:'Das sind ___ Kinder. (our)',o:['unsere','unser','unseren'],w:'Plural nominative → unsere.'},
{q:'Ist das ___ Auto? (your, ihr = you all)',o:['euer','eurer','euere'],w:'Neuter nominative, no ending: euer.'}]});

G.push({id:'a1-modals',l:'A1',t:'Modal verbs',
s:'können, müssen, wollen, möchten, dürfen, sollen – with the main verb at the end.',
x:['A modal verb is conjugated in position 2 and the main verb goes to the **end** of the sentence in the infinitive. This "sentence bracket" (Satzklammer) is typical of German.','In the singular, modals are irregular and ich and er/sie/es have **no ending**.'],
tb:{h:['','können','müssen','wollen','dürfen','sollen','möchten'],r:[['ich','kann','muss','will','darf','soll','möchte'],['du','kannst','musst','willst','darfst','sollst','möchtest'],['er/sie/es','kann','muss','will','darf','soll','möchte'],['wir','können','müssen','wollen','dürfen','sollen','möchten'],['ihr','könnt','müsst','wollt','dürft','sollt','möchtet'],['sie/Sie','können','müssen','wollen','dürfen','sollen','möchten']]},
r:['können = can / be able; müssen = must / have to; wollen = want; dürfen = may / be allowed; sollen = should / be supposed to; möchten = would like.','nicht müssen = not have to (not "must not"). "Must not" is nicht dürfen: Du darfst hier nicht rauchen.'],
e:[['Ich kann gut schwimmen.','I can swim well.'],['Wir müssen morgen früh aufstehen.','We have to get up early tomorrow.'],['Möchtest du einen Tee trinken?','Would you like to drink a tea?'],['Hier darf man nicht parken.','You are not allowed to park here.']],
q:[{q:'Er ___ heute nicht kommen. (können)',o:['kann','könnt','kannt'],w:'er + können → kann (no ending).'},
{q:'Which sentence is correct?',o:['Ich will heute Pizza essen.','Ich will essen heute Pizza.','Ich essen will heute Pizza.'],w:'Modal in position 2, infinitive at the end.'},
{q:'"You don\'t have to come" =',o:['Du musst nicht kommen.','Du darfst nicht kommen.','Du sollst nicht kommen.'],w:'nicht müssen = no obligation.'}]});

G.push({id:'a1-separable',l:'A1',t:'Separable verbs',
s:'The prefix jumps to the end of the sentence.',
x:['Many verbs have a prefix that separates in the present tense and goes to the **end** of the clause: **aufstehen** → Ich stehe um 7 Uhr auf.','The stress is on the prefix (AUFstehen). Common separable prefixes: ab-, an-, auf-, aus-, ein-, mit-, nach-, vor-, weg-, zu-, zurück-, fern-.'],
tb:{h:['Infinitive','Sentence'],r:[['anrufen','Ich rufe dich morgen an.'],['einkaufen','Wir kaufen am Samstag ein.'],['fernsehen','Er sieht jeden Abend fern.'],['mitkommen','Kommst du mit?']]},
r:['With a modal verb the separable verb stays together at the end: Ich muss morgen früh aufstehen.','Inseparable prefixes never separate and are not stressed: be-, ge-, er-, ver-, zer-, ent-, emp-, miss- (Ich verstehe, ich bekomme).'],
e:[['Der Zug fährt um 9 Uhr ab.','The train leaves at 9.'],['Ich räume heute mein Zimmer auf.','I am tidying my room today.'],['Wann kommst du zurück?','When are you coming back?']],
q:[{q:'Ich ___ dich heute Abend ___. (anrufen)',o:['rufe … an','anrufe … –','rufe an … –'],w:'The prefix goes to the end: Ich rufe dich heute Abend an.'},
{q:'Which verb is NOT separable?',o:['verstehen','aufstehen','anfangen'],w:'ver- is an inseparable prefix.'},
{q:'Ich will morgen ___. (einkaufen)',o:['einkaufen','kaufen ein','ein kaufen'],w:'After a modal the infinitive stays in one piece.'}]});

G.push({id:'a1-imperative',l:'A1',t:'The imperative',
s:'Giving instructions to du, ihr and Sie.',
x:['The imperative has three forms. The verb comes **first**, and for du and ihr there is no pronoun.'],
tb:{h:['Form','How to build it','kommen','nehmen','sein'],r:[['du','du-form without -st','Komm!','Nimm!','Sei!'],['ihr','ihr-form','Kommt!','Nehmt!','Seid!'],['Sie','infinitive + Sie','Kommen Sie!','Nehmen Sie!','Seien Sie!']]},
r:['Verbs with a → ä do not take the umlaut in the du-imperative: du fährst → Fahr!','Separable prefixes go to the end: Mach das Fenster auf!','Add bitte or mal to sound friendlier: Komm bitte mal her.'],
e:[['Hilf mir bitte!','Please help me!'],['Seid leise!','Be quiet! (you all)'],['Rufen Sie mich morgen an.','Call me tomorrow.'],['Fahr vorsichtig!','Drive carefully!']],
q:[{q:'Imperative (du) of "sprechen":',o:['Sprich!','Sprech!','Sprichst!'],w:'e → i verbs keep the change: du sprichst → Sprich!'},
{q:'Imperative (Sie) of "warten":',o:['Warten Sie!','Wartet!','Warte Sie!'],w:'Sie-form: infinitive + Sie.'},
{q:'Imperative (du) of "fahren":',o:['Fahr!','Fähr!','Fährst!'],w:'a → ä verbs drop the umlaut in the imperative.'}]});

G.push({id:'a1-time-prepositions',l:'A1',t:'Prepositions of time: am, um, im',
s:'Clock times, days and months.',
x:['Three short prepositions cover most time expressions at A1.'],
tb:{h:['Preposition','Used for','Example'],r:[['um','clock times','um 8 Uhr, um halb drei'],['am','days, dates, parts of the day','am Montag, am 3. Mai, am Abend'],['im','months, seasons','im Juli, im Winter'],['in der','the night, weeks','in der Nacht, in der nächsten Woche'],['von … bis','time span','von 9 bis 17 Uhr'],['– (no preposition)','years','Ich bin 1990 geboren.']]},
r:['am = an + dem, im = in + dem (contractions).','halb drei = 2:30 (half way to three), not 3:30.'],
e:[['Der Kurs beginnt um 18 Uhr.','The course starts at 6 pm.'],['Am Wochenende schlafe ich lange.','At the weekend I sleep in.'],['Im August fahren wir ans Meer.','In August we are going to the sea.']],
q:[{q:'Wir treffen uns ___ Freitag.',o:['am','um','im'],w:'Days take am.'},
{q:'Das Konzert beginnt ___ 20 Uhr.',o:['um','am','im'],w:'Clock times take um.'},
{q:'"halb vier" means:',o:['3:30','4:30','4:15'],w:'halb vier = half way to four.'}]});

/* ===================== A2 ===================== */
G.push({id:'a2-perfekt-haben',l:'A2',t:'Perfekt with haben',
s:'The spoken past tense: haben + past participle.',
x:['In spoken German you talk about the past mostly with the **Perfekt**: a form of **haben** (or sein) in position 2 + the **past participle** at the end.'],
tb:{h:['Verb type','Participle','Example'],r:[['regular','ge- + stem + -t','machen → gemacht, kaufen → gekauft'],['irregular','ge- + (changed) stem + -en','sehen → gesehen, trinken → getrunken, schreiben → geschrieben'],['separable','prefix + ge + stem','einkaufen → eingekauft, anrufen → angerufen'],['inseparable (be-, ver-, er-…)','no ge-','bezahlen → bezahlt, verstehen → verstanden'],['ending in -ieren','no ge-','studieren → studiert, telefonieren → telefoniert']]},
r:['The participle always goes to the end of the clause.','Mixed verbs: denken → gedacht, bringen → gebracht, wissen → gewusst, kennen → gekannt.'],
e:[['Ich habe gestern einen Film gesehen.','I saw a film yesterday.'],['Hast du schon gegessen?','Have you eaten yet?'],['Wir haben im Supermarkt eingekauft.','We shopped at the supermarket.'],['Er hat Medizin studiert.','He studied medicine.']],
q:[{q:'Ich habe das nicht ___. (verstehen)',o:['verstanden','geversteht','verstehtet'],w:'ver- is inseparable: no ge-; irregular participle verstanden.'},
{q:'Wir haben dich gestern ___. (anrufen)',o:['angerufen','geanrufen','anrufen'],w:'Separable: an + ge + rufen.'},
{q:'Sie hat in Wien ___. (studieren)',o:['studiert','gestudiert','studieren'],w:'-ieren verbs have no ge-.'}]});

G.push({id:'a2-perfekt-sein',l:'A2',t:'Perfekt with sein',
s:'Movement from A to B and changes of state.',
x:['Some verbs form the Perfekt with **sein** instead of haben. These are verbs that are **intransitive** (no accusative object) and describe a **movement from one place to another** or a **change of state**.'],
tb:{h:['Group','Examples'],r:[['movement','gehen → ist gegangen, fahren → ist gefahren, fliegen → ist geflogen, kommen → ist gekommen, laufen → ist gelaufen'],['change of state','aufstehen → ist aufgestanden, einschlafen → ist eingeschlafen, werden → ist geworden, sterben → ist gestorben'],['exceptions','sein → ist gewesen, bleiben → ist geblieben, passieren → ist passiert']]},
r:['With an accusative object, verbs of movement take haben: Ich bin nach Berlin gefahren, but Ich habe das Auto gefahren.','In southern Germany and Austria liegen, sitzen, stehen also take sein.'],
e:[['Ich bin um 6 Uhr aufgestanden.','I got up at 6.'],['Wir sind nach Spanien geflogen.','We flew to Spain.'],['Was ist passiert?','What happened?'],['Er ist zu Hause geblieben.','He stayed at home.']],
q:[{q:'Sie ___ gestern ins Kino gegangen.',o:['ist','hat','sind'],w:'gehen = movement → sein.'},
{q:'Ich ___ den ganzen Tag gearbeitet.',o:['habe','bin','hat'],w:'arbeiten is not movement or change of state → haben.'},
{q:'Wo ___ ihr gewesen?',o:['seid','habt','sind'],w:'sein → ist gewesen; ihr seid.'}]});

G.push({id:'a2-praeteritum-basic',l:'A2',t:'Präteritum of sein, haben and the modals',
s:'Even in speech: war, hatte, konnte, musste.',
x:['For most verbs, spoken German uses the Perfekt. But **sein**, **haben** and the **modal verbs** are normally used in the simple past (Präteritum), even in conversation.'],
tb:{h:['','sein','haben','können','müssen','wollen'],r:[['ich','war','hatte','konnte','musste','wollte'],['du','warst','hattest','konntest','musstest','wolltest'],['er/sie/es','war','hatte','konnte','musste','wollte'],['wir','waren','hatten','konnten','mussten','wollten'],['ihr','wart','hattet','konntet','musstet','wolltet'],['sie/Sie','waren','hatten','konnten','mussten','wollten']]},
r:['ich and er/sie/es have the same form and no ending.','Modals lose their umlaut: können → konnte, müssen → musste, dürfen → durfte. sollen → sollte, wollen → wollte.','es gibt → es gab.'],
e:[['Gestern war ich krank.','Yesterday I was ill.'],['Wir hatten keine Zeit.','We had no time.'],['Ich konnte nicht schlafen.','I could not sleep.'],['Früher gab es hier ein Kino.','There used to be a cinema here.']],
q:[{q:'Letztes Jahr ___ wir in Rom.',o:['waren','wart','war'],w:'wir → waren.'},
{q:'Er ___ gestern arbeiten. (müssen)',o:['musste','müsste','muss'],w:'Präteritum of müssen loses the umlaut: musste. (müsste is Konjunktiv II.)'},
{q:'___ du Glück? (haben, past)',o:['Hattest','Hast','Hattet'],w:'du → hattest.'}]});

G.push({id:'a2-dative',l:'A2',t:'The dative case',
s:'The indirect object: to whom, for whom.',
x:['The **dative** marks the indirect object, usually a person who receives something: Ich gebe **dem Mann** das Buch. It is also required after certain prepositions and verbs.'],
tb:{h:['','Masculine','Feminine','Neuter','Plural'],r:[['Nominative','der / ein','die / eine','das / ein','die'],['Accusative','den / einen','die / eine','das / ein','die'],['Dative','dem / einem','der / einer','dem / einem','den + noun -n']]},
r:['Dative plural adds -n to the noun if it does not already end in -n or -s: den Kindern, but den Autos.','Pronouns: mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen.','Word order: dative noun before accusative noun (Ich gebe dem Kind den Ball), but an accusative pronoun comes before a dative (Ich gebe ihn dem Kind).'],
e:[['Ich schenke meiner Mutter Blumen.','I am giving my mother flowers.'],['Kannst du mir helfen?','Can you help me?'],['Er erklärt den Kindern das Spiel.','He explains the game to the children.'],['Wie geht es Ihnen?','How are you? (polite)']],
q:[{q:'Ich gebe ___ Frau das Geld.',o:['der','die','dem'],w:'Feminine dative → der.'},
{q:'Wir helfen ___ Kindern.',o:['den','die','dem'],w:'Dative plural → den + -n.'},
{q:'Gib ___ bitte das Salz. (ich)',o:['mir','mich','ich'],w:'The receiver is dative: mir.'}]});

G.push({id:'a2-dative-verbs',l:'A2',t:'Verbs with the dative',
s:'helfen, gefallen, gehören, danken – the "person" is dative.',
x:['Some verbs take only a **dative** object, even though English uses a direct object. Learn them as a group.'],
tb:{h:['Verb','Example'],r:[['helfen','Ich helfe dir.'],['danken','Wir danken Ihnen.'],['gefallen','Der Film gefällt mir. (I like the film.)'],['gehören','Das Auto gehört meinem Vater.'],['passen','Die Hose passt mir nicht.'],['schmecken','Schmeckt dir der Kuchen?'],['antworten','Bitte antworte mir.'],['gratulieren','Ich gratuliere dir zum Geburtstag.'],['fehlen','Du fehlst mir. (I miss you.)']]},
r:['With gefallen, schmecken, passen and fehlen the thing is the subject, the person is dative: Die Schuhe gefallen mir.','Es geht mir gut (I am fine) uses the dative too.'],
e:[['Gefällt dir die Wohnung?','Do you like the flat?'],['Das Buch gehört mir.','The book belongs to me.'],['Kann ich Ihnen helfen?','Can I help you?']],
q:[{q:'Ich helfe ___ Nachbarin.',o:['der','die','dem'],w:'helfen takes the dative; feminine dative → der.'},
{q:'Die Schuhe ___ mir gut.',o:['gefallen','gefällt','gefallt'],w:'The subject is die Schuhe (plural) → gefallen.'},
{q:'Ich danke ___ für die Hilfe. (du)',o:['dir','dich','du'],w:'danken + dative.'}]});

G.push({id:'a2-case-prepositions',l:'A2',t:'Prepositions with accusative or dative',
s:'Fixed-case prepositions to learn by heart.',
x:['Many prepositions always take the same case, whatever the meaning.'],
tb:{h:['Case','Prepositions','Example'],r:[['Accusative','durch, für, gegen, ohne, um, bis, entlang (after the noun)','für meinen Bruder, ohne dich, durch den Park'],['Dative','aus, bei, mit, nach, seit, von, zu, gegenüber, außer','mit dem Bus, nach der Arbeit, seit einem Jahr, zum Arzt']]},
r:['Contractions: zu dem → zum, zu der → zur, bei dem → beim, von dem → vom.','zu = to a person or building (zum Arzt, zur Bank); nach = to cities and countries without article (nach Berlin) and nach Hause; in = to countries with an article (in die Schweiz).','seit + dative for something that started in the past and continues: Ich wohne seit drei Jahren hier.'],
e:[['Ich fahre mit dem Fahrrad zur Arbeit.','I cycle to work.'],['Das Geschenk ist für dich.','The present is for you.'],['Nach dem Essen gehen wir spazieren.','After the meal we go for a walk.'],['Sie kommt aus der Türkei.','She comes from Turkey.']],
q:[{q:'Ich gehe heute ___ Arzt.',o:['zum','nach','zu'],w:'To a person/practice → zu + dem = zum.'},
{q:'Wir laufen durch ___ Wald.',o:['den','dem','der'],w:'durch + accusative; der Wald → den Wald.'},
{q:'Er lernt ___ zwei Jahren Deutsch.',o:['seit','für','vor'],w:'An action that started in the past and continues → seit + dative.'}]});

G.push({id:'a2-two-way',l:'A2',t:'Two-way prepositions (Wechselpräpositionen)',
s:'Wohin? → accusative. Wo? → dative.',
x:['Nine prepositions take the **accusative** for a movement towards a destination (**wohin?**) and the **dative** for a location (**wo?**): **an, auf, hinter, in, neben, über, unter, vor, zwischen**.'],
tb:{h:['Wohin? (movement, accusative)','Wo? (location, dative)'],r:[['Ich lege das Buch auf den Tisch.','Das Buch liegt auf dem Tisch.'],['Ich hänge das Bild an die Wand.','Das Bild hängt an der Wand.'],['Wir gehen in das (ins) Kino.','Wir sind im Kino.'],['Er stellt die Flasche in den Kühlschrank.','Die Flasche steht im Kühlschrank.']]},
r:['Verb pairs: legen (acc.) / liegen (dat.), stellen / stehen, setzen / sitzen, hängen / hängen.','Contractions: in das → ins, an das → ans, in dem → im, an dem → am.','In time expressions an, in and vor take the dative: vor einer Woche, in einem Monat.'],
e:[['Die Katze springt auf das Sofa.','The cat jumps onto the sofa.'],['Die Katze schläft auf dem Sofa.','The cat is sleeping on the sofa.'],['Häng die Jacke in den Schrank!','Hang the jacket in the wardrobe!']],
q:[{q:'Ich stelle die Vase auf ___ Tisch.',o:['den','dem','der'],w:'stellen = movement (wohin?) → accusative.'},
{q:'Die Vase steht auf ___ Tisch.',o:['dem','den','das'],w:'stehen = location (wo?) → dative.'},
{q:'Wir fahren morgen ___ Berge.',o:['in die','in den','im'],w:'Direction → accusative; plural die Berge.'}]});

G.push({id:'a2-reflexive',l:'A2',t:'Reflexive verbs',
s:'sich freuen, sich waschen, sich treffen.',
x:['Reflexive verbs use a reflexive pronoun that refers back to the subject. Some verbs are always reflexive (sich freuen, sich beeilen), others can be used with or without (waschen / sich waschen).'],
tb:{h:['Person','Accusative','Dative'],r:[['ich','mich','mir'],['du','dich','dir'],['er/sie/es/man','sich','sich'],['wir','uns','uns'],['ihr','euch','euch'],['sie/Sie','sich','sich']]},
r:['Use the dative reflexive when there is another accusative object: Ich wasche mich. → Ich wasche mir die Hände.','Common reflexive verbs: sich freuen (auf/über), sich ärgern, sich interessieren für, sich erinnern an, sich beeilen, sich ausruhen, sich anziehen, sich setzen, sich vorstellen.','In the Perfekt reflexive verbs take haben: Ich habe mich gefreut.'],
e:[['Ich freue mich auf den Urlaub.','I am looking forward to the holiday.'],['Beeil dich!','Hurry up!'],['Wir treffen uns um acht.','We are meeting at eight.'],['Ich putze mir die Zähne.','I brush my teeth.']],
q:[{q:'Interessierst du ___ für Musik?',o:['dich','dir','sich'],w:'Accusative reflexive for du: dich.'},
{q:'Ich kämme ___ die Haare.',o:['mir','mich','sich'],w:'die Haare is already the accusative object → dative reflexive mir.'},
{q:'Sie ___ sich über das Geschenk gefreut.',o:['hat','ist','haben'],w:'Reflexive verbs form the Perfekt with haben.'}]});

G.push({id:'a2-subordinate',l:'A2',t:'Subordinate clauses: weil, dass, wenn, ob',
s:'In a subordinate clause the conjugated verb goes to the end.',
x:['Subordinating conjunctions send the conjugated verb to the **end** of their clause. The clauses are separated by a comma.','If the subordinate clause comes **first**, it counts as position 1, so the main clause starts with the verb.'],
tb:{h:['Conjunction','Meaning','Example'],r:[['weil','because','Ich bleibe zu Hause, weil ich krank bin.'],['dass','that','Ich glaube, dass er recht hat.'],['wenn','if / whenever','Wenn es regnet, nehme ich den Bus.'],['ob','whether / if','Weißt du, ob sie kommt?']]},
r:['With a separable verb the prefix joins again: …, weil ich früh aufstehe.','With a modal verb the modal is last: …, weil ich arbeiten muss.','In the Perfekt the auxiliary is last: …, dass er gestern angerufen hat.','ob is used for indirect yes/no questions; for "if" in conditions use wenn.'],
e:[['Ich lerne Deutsch, weil ich in Deutschland arbeite.','I am learning German because I work in Germany.'],['Ich hoffe, dass du bald kommst.','I hope that you come soon.'],['Wenn ich Zeit habe, rufe ich dich an.','If I have time, I will call you.']],
q:[{q:'Ich komme nicht, weil ich keine Zeit ___.',o:['habe','haben','hatte habe'],w:'Verb at the end of the weil-clause.'},
{q:'Choose the correct order:',o:['Wenn du willst, können wir gehen.','Wenn du willst, wir können gehen.','Wenn willst du, können wir gehen.'],w:'Subordinate clause first → the main clause starts with the verb.'},
{q:'Ich weiß nicht, ___ er heute kommt.',o:['ob','wenn','dass'],w:'Indirect yes/no question → ob.'}]});

G.push({id:'a2-coordinating',l:'A2',t:'Coordinating conjunctions: und, aber, oder, denn, sondern',
s:'They do not change word order (position 0).',
x:['These five conjunctions join two main clauses **without** changing the word order: they stand in "position 0", outside the sentence.'],
tb:{h:['Conjunction','Meaning','Example'],r:[['und','and','Ich koche und du deckst den Tisch.'],['aber','but','Das Hotel ist teuer, aber es ist schön.'],['oder','or','Trinkst du Tee oder möchtest du Kaffee?'],['denn','because','Ich bleibe zu Hause, denn ich bin krank.'],['sondern','but rather (after a negation)','Er ist nicht faul, sondern müde.']]},
r:['denn and weil mean the same, but denn keeps normal word order and cannot start a sentence.','Use sondern, not aber, to correct a negative: nicht …, sondern …'],
e:[['Ich möchte kommen, aber ich habe keine Zeit.','I would like to come, but I have no time.'],['Wir fahren nicht mit dem Auto, sondern mit dem Zug.','We are not going by car but by train.']],
q:[{q:'Ich gehe früh ins Bett, ___ ich bin müde.',o:['denn','weil','sondern'],w:'Normal word order after the conjunction → denn.'},
{q:'Das ist nicht mein Handy, ___ deins.',o:['sondern','aber','oder'],w:'Correction after a negation → sondern.'},
{q:'Which is correct?',o:['Ich bin müde, aber ich arbeite weiter.','Ich bin müde, aber arbeite ich weiter.','Ich bin müde, aber ich weiter arbeite.'],w:'aber does not change word order.'}]});

G.push({id:'a2-comparison',l:'A2',t:'Comparative and superlative',
s:'schnell – schneller – am schnellsten.',
x:['The comparative adds **-er**, the superlative uses **am … -sten**. Many short adjectives take an umlaut. Use **als** for comparisons of inequality and **so … wie** for equality.'],
tb:{h:['Base','Comparative','Superlative'],r:[['klein','kleiner','am kleinsten'],['alt','älter','am ältesten'],['groß','größer','am größten'],['gut','besser','am besten'],['viel','mehr','am meisten'],['gern','lieber','am liebsten'],['hoch','höher','am höchsten'],['nah','näher','am nächsten']]},
r:['Adjectives ending in -d, -t, -s, -ß, -z add -est: am ältesten, am kürzesten.','Before a noun they take normal adjective endings: das größere Haus, der schnellste Zug.','Ich trinke lieber Tee (I prefer tea); am liebsten = most of all.'],
e:[['Berlin ist größer als München.','Berlin is bigger than Munich.'],['Mein Bruder ist so alt wie dein Bruder.','My brother is as old as your brother.'],['Im Sommer ist es am wärmsten.','It is warmest in summer.']],
q:[{q:'Der Zug ist schneller ___ der Bus.',o:['als','wie','so'],w:'Comparative + als.'},
{q:'Comparative of "gut":',o:['besser','guter','güter'],w:'gut – besser – am besten (irregular).'},
{q:'Ich trinke Kaffee gern, aber Tee trinke ich ___.',o:['lieber','gerner','mehr gern'],w:'gern – lieber – am liebsten.'}]});

G.push({id:'a2-adjective-endings-intro',l:'A2',t:'Adjective endings: first steps',
s:'An adjective before a noun needs an ending.',
x:['After **sein** an adjective has no ending: Das Auto ist **neu**. Before a noun it always takes an ending: das **neue** Auto.','At A2 you need two patterns: after the **definite article** (der/die/das) and after the **indefinite article** (ein/eine).'],
tb:{h:['','Masculine','Feminine','Neuter','Plural'],r:[['Nom. definite','der neue Tisch','die neue Lampe','das neue Bett','die neuen Stühle'],['Nom. indefinite','ein neuer Tisch','eine neue Lampe','ein neues Bett','neue Stühle'],['Acc. definite','den neuen Tisch','die neue Lampe','das neue Bett','die neuen Stühle'],['Acc. indefinite','einen neuen Tisch','eine neue Lampe','ein neues Bett','neue Stühle']]},
r:['After der/die/das the ending is -e or -en. -e only in the five "singular nominative" spots (and acc. feminine/neuter).','After ein, the adjective shows the gender where ein cannot: ein neuer (masc.), ein neues (neuter).','All dative forms end in -en: mit dem neuen Auto, mit einer neuen Lampe.'],
e:[['Ich habe einen neuen Job.','I have a new job.'],['Das ist ein schönes Haus.','That is a beautiful house.'],['Die alte Frau wohnt neben uns.','The old woman lives next to us.']],
q:[{q:'Das ist ein ___ Problem. (groß)',o:['großes','großer','große'],w:'Neuter after ein → -es.'},
{q:'Ich suche den ___ Schlüssel. (klein)',o:['kleinen','kleine','kleiner'],w:'Accusative masculine after den → -en.'},
{q:'Er wohnt in einer ___ Stadt. (schön)',o:['schönen','schöne','schöner'],w:'All dative forms after an article end in -en.'}]});
/* ===================== B1 ===================== */
G.push({id:'b1-praeteritum',l:'B1',t:'Präteritum for telling stories',
s:'The written past tense of novels, reports and news.',
x:['In writing (stories, reports, newspapers) German uses the **Präteritum** for most verbs. In conversation it is mainly used for sein, haben, the modals and some common verbs (gab, wusste, ging, kam, fand).'],
tb:{h:['','Regular: machen','Irregular: gehen','Irregular: fahren','Mixed: denken'],r:[['ich','machte','ging','fuhr','dachte'],['du','machtest','gingst','fuhrst','dachtest'],['er/sie/es','machte','ging','fuhr','dachte'],['wir','machten','gingen','fuhren','dachten'],['ihr','machtet','gingt','fuhrt','dachtet'],['sie/Sie','machten','gingen','fuhren','dachten']]},
r:['Regular verbs: stem + -te + ending. Stems in -t/-d add e: arbeitete, redete.','Irregular verbs change the stem and have no ending for ich and er/sie/es: kommen → kam, sehen → sah, finden → fand, sprechen → sprach, bleiben → blieb.','Learn irregular verbs as three forms: gehen – ging – gegangen.'],
e:[['Es war einmal ein König, der hatte drei Töchter.','Once upon a time there was a king who had three daughters.'],['Nach dem Essen gingen wir an den See.','After the meal we went to the lake.'],['Der Zug kam mit zwanzig Minuten Verspätung an.','The train arrived twenty minutes late.']],
q:[{q:'Präteritum of "sie kommt":',o:['sie kam','sie kommte','sie kamte'],w:'kommen – kam – gekommen.'},
{q:'Präteritum of "ich arbeite":',o:['ich arbeitete','ich arbeitte','ich arbeite'],w:'Stem ends in -t → extra e: arbeitete.'},
{q:'Präteritum of "wir finden":',o:['wir fanden','wir findeten','wir fandten'],w:'finden – fand – gefunden; wir fanden.'}]});

G.push({id:'b1-plusquamperfekt',l:'B1',t:'Plusquamperfekt',
s:'The past before the past: hatte/war + participle.',
x:['The **Plusquamperfekt** describes an action that happened **before** another past action. Form: Präteritum of haben or sein + past participle.','It is typically used with **nachdem**.'],
tb:{h:['Perfekt','Plusquamperfekt'],r:[['Ich habe gegessen.','Ich hatte gegessen.'],['Sie ist angekommen.','Sie war angekommen.']]},
r:['Choose hatte or war with the same rule as the Perfekt (movement/change of state → sein).','Tense sequence with nachdem: Plusquamperfekt in the nachdem-clause, Präteritum or Perfekt in the main clause.'],
e:[['Nachdem ich gegessen hatte, ging ich spazieren.','After I had eaten, I went for a walk.'],['Als wir ankamen, hatte der Film schon angefangen.','When we arrived, the film had already started.'],['Er hatte den Schlüssel vergessen.','He had forgotten the key.']],
q:[{q:'Nachdem sie die Prüfung bestanden ___, feierte sie.',o:['hatte','hat','war'],w:'nachdem + Plusquamperfekt; bestehen takes haben.'},
{q:'Als ich ankam, ___ der Zug schon abgefahren.',o:['war','hatte','ist'],w:'abfahren = movement → sein → war abgefahren.'},
{q:'The Plusquamperfekt is formed with:',o:['hatte/war + participle','habe/bin + participle','würde + infinitive'],w:'Präteritum of the auxiliary + participle.'}]});

G.push({id:'b1-futur1',l:'B1',t:'Futur I',
s:'werden + infinitive: plans, predictions, assumptions.',
x:['**Futur I** = werden (position 2) + infinitive (end). In everyday German the present tense with a time expression is often enough for the future. Futur I is used for **predictions, promises, intentions** and **assumptions about the present**.'],
tb:{h:['Person','werden'],r:[['ich','werde'],['du','wirst'],['er/sie/es','wird'],['wir','werden'],['ihr','werdet'],['sie/Sie','werden']]},
r:['Assumption: Er wird wohl krank sein. (He is probably ill.)','Promise or strong intention: Ich werde dir helfen.','Do not confuse werden + infinitive (future) with werden + participle (passive).'],
e:[['Morgen wird es regnen.','It will rain tomorrow.'],['Ich werde nie wieder rauchen.','I will never smoke again.'],['Sie wird wohl schon zu Hause sein.','She is probably already at home.']],
q:[{q:'Du ___ das schaffen!',o:['wirst','wird','werdest'],w:'du → wirst.'},
{q:'"Er wird wohl im Büro sein" expresses:',o:['an assumption about now','a passive action','a past action'],w:'werden + wohl + infinitive = assumption.'},
{q:'Which is Futur I?',o:['Wir werden umziehen.','Wir werden umgezogen.','Wir sind umgezogen.'],w:'werden + infinitive.'}]});

G.push({id:'b1-genitive',l:'B1',t:'The genitive case',
s:'Possession and some prepositions: des Mannes, der Frau.',
x:['The **genitive** shows possession or belonging (of …). In speech it is often replaced by **von + dative**, but in writing it is standard.'],
tb:{h:['','Masculine','Feminine','Neuter','Plural'],r:[['Definite','des Vaters','der Mutter','des Kindes','der Eltern'],['Indefinite','eines Vaters','einer Mutter','eines Kindes','– (von Eltern)'],['Adjective','des alten Mannes','der alten Frau','des kleinen Kindes','der alten Leute']]},
r:['Masculine and neuter nouns add -s or -es (one-syllable nouns often -es: des Mannes, des Buches).','Names: Annas Auto, Peters Bruder (no apostrophe).','Genitive prepositions: wegen, trotz, während, statt (anstatt), innerhalb, außerhalb.','Question word: wessen? (whose?)'],
e:[['Das ist das Auto meines Vaters.','This is my father\'s car.'],['Die Farbe des Hauses gefällt mir.','I like the colour of the house.'],['Wegen des Regens bleiben wir zu Hause.','Because of the rain we are staying at home.']],
q:[{q:'Das ist die Tasche ___ Lehrerin.',o:['der','des','die'],w:'Feminine genitive → der.'},
{q:'Der Name ___ Hotels ist lang.',o:['des','dem','der'],w:'Neuter genitive → des + -s.'},
{q:'Trotz ___ Wetters gingen wir los.',o:['des schlechten','dem schlechten','das schlechte'],w:'trotz + genitive; adjective after des → -en.'}]});

G.push({id:'b1-adjective-endings',l:'B1',t:'Adjective declension: the complete system',
s:'Weak, mixed and strong endings.',
x:['Adjective endings depend on what comes before the adjective. Rule of thumb: **the case and gender must be shown once**. If the article shows it, the adjective takes a "weak" -e/-en; if not, the adjective takes the "strong" ending itself.'],
tb:{h:['Strong (no article)','Masculine','Feminine','Neuter','Plural'],r:[['Nominative','guter Wein','gute Milch','gutes Brot','gute Freunde'],['Accusative','guten Wein','gute Milch','gutes Brot','gute Freunde'],['Dative','gutem Wein','guter Milch','gutem Brot','guten Freunden'],['Genitive','guten Weines','guter Milch','guten Brotes','guter Freunde']]},
r:['Weak (after der, dieser, jeder, welcher, alle): -e in nominative singular and accusative feminine/neuter, -en everywhere else.','Mixed (after ein, kein, mein, dein …): like weak, except nom. masc. -er (ein guter), nom./acc. neuter -es (ein gutes).','Strong (no article, after numbers, viele, einige, wenige): the adjective takes the ending the definite article would have (der → -er, dem → -em), except genitive masc./neuter -en.'],
e:[['Ich trinke gern kalten Kaffee.','I like drinking cold coffee.'],['Mit freundlichen Grüßen','With kind regards'],['Sie hat viele gute Ideen.','She has many good ideas.'],['Wir suchen eine Wohnung mit großem Balkon.','We are looking for a flat with a big balcony.']],
q:[{q:'Ich trinke gern ___ Tee. (grün, no article)',o:['grünen','grüner','grünem'],w:'Strong, accusative masculine (den) → -en.'},
{q:'Mit ___ Grüßen (freundlich)',o:['freundlichen','freundliche','freundlicher'],w:'Strong dative plural (den) → -en.'},
{q:'Das ist kein ___ Wetter. (schön)',o:['schönes','schöne','schönen'],w:'Mixed, neuter nominative → -es.'}]});

G.push({id:'b1-relative',l:'B1',t:'Relative clauses',
s:'der, die, das, dem, den, denen, dessen, deren …',
x:['A relative clause describes a noun. The relative pronoun takes its **gender and number** from the noun it refers to, and its **case** from its role in the relative clause. The verb goes to the end.'],
tb:{h:['','Masculine','Feminine','Neuter','Plural'],r:[['Nominative','der','die','das','die'],['Accusative','den','die','das','die'],['Dative','dem','der','dem','denen'],['Genitive','dessen','deren','dessen','deren']]},
r:['The relative clause is separated by commas and usually follows the noun directly.','Der Mann, der dort steht (subject → nominative); Der Mann, den ich kenne (object → accusative); Der Mann, dem ich helfe (helfen + dative).','Dative plural is denen, not den.'],
e:[['Das ist der Kollege, der aus Spanien kommt.','That is the colleague who comes from Spain.'],['Der Film, den wir gesehen haben, war super.','The film that we saw was great.'],['Die Leute, denen ich geholfen habe, waren dankbar.','The people I helped were grateful.']],
q:[{q:'Die Frau, ___ ich gestern getroffen habe, ist Ärztin.',o:['die','der','den'],w:'Feminine, object of treffen → accusative die.'},
{q:'Der Freund, ___ ich das Buch gegeben habe, …',o:['dem','den','der'],w:'Receiver → dative masculine dem.'},
{q:'Die Kinder, mit ___ ich spiele, …',o:['denen','den','die'],w:'mit + dative plural → denen.'}]});

G.push({id:'b1-konjunktiv2',l:'B1',t:'Konjunktiv II: wishes, politeness, unreal conditions',
s:'würde + infinitive, wäre, hätte, könnte.',
x:['**Konjunktiv II** expresses things that are not real: wishes, hypothetical situations, advice, and polite requests.','For most verbs use **würde + infinitive**. For sein, haben and the modals use their own forms.'],
tb:{h:['Infinitive','Konjunktiv II (ich / er)'],r:[['sein','wäre'],['haben','hätte'],['werden','würde'],['können','könnte'],['müssen','müsste'],['dürfen','dürfte'],['sollen / wollen','sollte / wollte'],['wissen, kommen, gehen, geben (common own forms)','wüsste, käme, ginge, gäbe']]},
r:['Unreal condition: Wenn ich Zeit hätte, würde ich dir helfen.','Wish: Wenn ich doch mehr Geld hätte! / Ich wünschte, …','Polite request: Könnten Sie mir bitte helfen? Hätten Sie einen Moment?','Advice: An deiner Stelle würde ich … / Du solltest …'],
e:[['Wenn ich reich wäre, würde ich die Welt bereisen.','If I were rich, I would travel the world.'],['Könnten Sie das bitte wiederholen?','Could you repeat that please?'],['Du solltest mehr schlafen.','You should sleep more.']],
q:[{q:'Wenn ich Zeit ___, käme ich mit.',o:['hätte','habe','hatte'],w:'Unreal condition → Konjunktiv II hätte.'},
{q:'___ Sie mir bitte das Salz geben? (polite)',o:['Könnten','Können','Konnten'],w:'Konjunktiv II for politeness: könnten.'},
{q:'An deiner Stelle ___ ich zum Arzt gehen.',o:['würde','werde','wurde'],w:'Advice → würde + infinitive.'}]});

G.push({id:'b1-passive',l:'B1',t:'The passive (Vorgangspassiv)',
s:'werden + past participle: the action matters, not who does it.',
x:['The passive focuses on the action. Form: **werden** (conjugated) + **past participle** at the end. The doer can be added with **von + dative** (or durch + accusative for a means).'],
tb:{h:['Tense','Example'],r:[['Präsens','Das Haus wird gebaut.'],['Präteritum','Das Haus wurde gebaut.'],['Perfekt','Das Haus ist gebaut worden.'],['with doer','Das Haus wurde von einer Firma aus Köln gebaut.']]},
r:['In the passive Perfekt the participle of werden is **worden** (not geworden): ist … gebaut worden.','The accusative object of the active becomes the subject: Man repariert das Auto → Das Auto wird repariert.','Impersonal passive without subject: Hier wird nicht geraucht. Sonntags wird nicht gearbeitet.'],
e:[['Die Briefe werden morgen verschickt.','The letters will be sent tomorrow.'],['Das Museum wurde 1900 eröffnet.','The museum was opened in 1900.'],['Mein Fahrrad ist gestohlen worden.','My bike has been stolen.']],
q:[{q:'Die Tür ___ um 8 Uhr geöffnet. (present)',o:['wird','ist','werdet'],w:'Present passive: wird + participle.'},
{q:'Das Auto ist repariert ___.',o:['worden','geworden','werden'],w:'Passive Perfekt uses worden.'},
{q:'Die Mail wurde ___ meinem Chef geschrieben.',o:['von','durch','mit'],w:'The person who does it → von + dative.'}]});

G.push({id:'b1-zu-infinitive',l:'B1',t:'Infinitive with zu; um … zu, ohne … zu, statt … zu',
s:'Infinitive clauses after verbs, nouns and adjectives.',
x:['After many verbs, nouns and adjectives the second verb is an infinitive with **zu** at the end of the clause: Ich habe keine Lust, **zu arbeiten**.','**um … zu** expresses purpose (in order to), **ohne … zu** (without doing), **statt … zu** (instead of doing).'],
tb:{h:['Trigger','Example'],r:[['verbs: versuchen, vergessen, anfangen, aufhören, hoffen, vorhaben','Ich versuche, pünktlich zu sein.'],['nouns: Lust, Zeit, Angst, Spaß','Hast du Zeit, mir zu helfen?'],['adjectives: es ist wichtig/schwer/leicht','Es ist wichtig, regelmäßig zu üben.'],['um … zu','Ich lerne Deutsch, um in Berlin zu arbeiten.'],['ohne … zu','Er ging, ohne Tschüss zu sagen.'],['statt … zu','Statt zu lernen, sieht sie fern.']]},
r:['Separable verbs put zu between prefix and verb: anzurufen, aufzustehen.','Modal verbs, and verbs like sehen, hören, lassen, gehen, never take zu: Ich muss gehen.','um … zu only works when both clauses have the same subject; otherwise use damit: Ich spreche langsam, damit du mich verstehst.'],
e:[['Ich habe vergessen, dich anzurufen.','I forgot to call you.'],['Sie spart, um ein Auto zu kaufen.','She is saving to buy a car.'],['Er hat das Haus verlassen, ohne die Tür abzuschließen.','He left the house without locking the door.']],
q:[{q:'Vergiss nicht, das Licht ___!',o:['auszumachen','zu ausmachen','ausmachen zu'],w:'Separable: aus + zu + machen.'},
{q:'Ich lerne viel, ___ die Prüfung zu bestehen.',o:['um','damit','ohne'],w:'Purpose with the same subject → um … zu.'},
{q:'Ich erkläre es dir, ___ du es verstehst.',o:['damit','um','statt'],w:'Different subjects → damit.'}]});

G.push({id:'b1-temporal',l:'B1',t:'Temporal clauses: als, wenn, während, bevor, nachdem, seit, bis',
s:'When, while, before, after, since, until.',
x:['Temporal conjunctions are subordinating: the verb goes to the end.'],
tb:{h:['Conjunction','Use','Example'],r:[['als','one single event in the past','Als ich klein war, wohnten wir in Hamburg.'],['wenn','repeated events (whenever) or future/present','Immer wenn ich Zeit hatte, las ich.'],['während','while (at the same time)','Während er kochte, deckte sie den Tisch.'],['bevor','before','Bevor du gehst, ruf mich an.'],['nachdem','after (with Plusquamperfekt)','Nachdem er gegessen hatte, schlief er ein.'],['seit(dem)','since (and still now)','Seit ich hier wohne, bin ich glücklich.'],['bis','until','Warte, bis ich komme.'],['sobald','as soon as','Sobald ich ankomme, melde ich mich.']]},
r:['als vs. wenn in the past: one time → als; several times → (immer) wenn.','Do not confuse the conjunction nachdem with the adverb danach: Danach ging er (main clause, verb second).'],
e:[['Als ich nach Deutschland kam, sprach ich kein Deutsch.','When I came to Germany I spoke no German.'],['Jedes Mal, wenn es regnet, bleibe ich zu Hause.','Every time it rains I stay at home.'],['Während ich arbeite, höre ich Musik.','While I work I listen to music.']],
q:[{q:'___ ich 18 wurde, machte ich den Führerschein.',o:['Als','Wenn','Wann'],w:'One event in the past → als.'},
{q:'Immer ___ sie kam, brachte sie Kuchen mit.',o:['wenn','als','wann'],w:'Repeated past events → wenn.'},
{q:'Ich warte, ___ du fertig bist.',o:['bis','seit','bevor'],w:'until → bis.'}]});

G.push({id:'b1-prepositional-verbs',l:'B1',t:'Verbs with prepositions; da- and wo- compounds',
s:'warten auf, denken an, sich freuen über – darauf, worauf?',
x:['Many verbs are used with a fixed preposition, and the preposition decides the case. Learn verb + preposition + case together.','For **things**, replace the preposition + noun with **da(r)- + preposition**; ask with **wo(r)- + preposition**. For **people**, keep the preposition + pronoun.'],
tb:{h:['Verb','Case','Thing','Person'],r:[['warten auf','Akk.','Worauf wartest du? – Darauf.','Auf wen wartest du? – Auf ihn.'],['denken an','Akk.','Woran denkst du? – Daran.','An wen denkst du? – An sie.'],['sich freuen über / auf','Akk.','Worüber freust du dich? – Darüber.','—'],['sich interessieren für','Akk.','Wofür interessierst du dich? – Dafür.','Für wen? – Für ihn.'],['sprechen mit / über','Dat. / Akk.','Worüber sprecht ihr?','Mit wem sprichst du?'],['träumen von','Dat.','Wovon träumst du? – Davon.','Von wem? – Von dir.'],['Angst haben vor','Dat.','Wovor hast du Angst?','Vor wem?']]},
r:['An r is added before a vowel: darauf, woran, darüber.','da-compounds can announce a following clause: Ich freue mich darauf, dich zu sehen. Ich warte darauf, dass du anrufst.','sich freuen auf = look forward to (future); sich freuen über = be happy about (present/past).'],
e:[['Ich denke oft an meine Kindheit.','I often think of my childhood.'],['Wir freuen uns auf die Ferien.','We are looking forward to the holidays.'],['Worüber habt ihr gesprochen?','What did you talk about?']],
q:[{q:'Ich warte ___ den Bus.',o:['auf','für','an'],w:'warten auf + accusative.'},
{q:'___ interessierst du dich? – Für Politik.',o:['Wofür','Für was','Woran'],w:'Thing → wo(r)- + preposition: wofür.'},
{q:'Ich freue mich ___, dich wiederzusehen.',o:['darauf','dafür','daran'],w:'sich freuen auf → darauf, pointing to the zu-clause.'}]});

G.push({id:'b1-two-part',l:'B1',t:'Two-part conjunctions',
s:'sowohl … als auch, entweder … oder, weder … noch, nicht nur … sondern auch, zwar … aber.',
x:['Two-part (correlative) conjunctions connect parallel ideas.'],
tb:{h:['Conjunction','Meaning','Example'],r:[['sowohl … als auch','both … and','Sie spricht sowohl Englisch als auch Spanisch.'],['entweder … oder','either … or','Entweder kommst du mit, oder du bleibst hier.'],['weder … noch','neither … nor','Ich habe weder Zeit noch Geld.'],['nicht nur … sondern auch','not only … but also','Er ist nicht nur klug, sondern auch nett.'],['zwar … aber','admittedly … but','Das Hotel ist zwar teuer, aber sehr schön.'],['je … desto / umso','the … the','Je mehr ich übe, desto besser spreche ich.']]},
r:['weder … noch is already negative: never add nicht or kein.','je + comparative → verb at the end; desto + comparative → verb follows directly: Je älter er wird, desto ruhiger ist er.'],
e:[['Wir können entweder ins Kino oder ins Theater gehen.','We can go either to the cinema or to the theatre.'],['Das Projekt war zwar schwierig, aber erfolgreich.','The project was difficult, it is true, but successful.']],
q:[{q:'Er trinkt ___ Kaffee noch Tee.',o:['weder','entweder','sowohl'],w:'neither … nor → weder … noch.'},
{q:'Je früher wir losfahren, ___ weniger Stau gibt es.',o:['desto','je','als'],w:'je … desto.'},
{q:'Which is correct?',o:['Je mehr ich lese, desto mehr weiß ich.','Je mehr lese ich, desto mehr ich weiß.','Je mehr ich lese, desto ich weiß mehr.'],w:'je-clause: verb last; desto + comparative + verb.'}]});

/* ===================== B2 ===================== */
G.push({id:'b2-passive-advanced',l:'B2',t:'Passive with modal verbs; Zustandspassiv',
s:'muss repariert werden; ist geschlossen.',
x:['**Passive with a modal verb**: modal in position 2 + participle + **werden** at the end: Das Formular **muss** bis Freitag **ausgefüllt werden**.','The **Zustandspassiv** (state passive) uses **sein** + participle and describes the **result** of an action, not the action itself.'],
tb:{h:['Form','Example','Meaning'],r:[['Vorgangspassiv','Die Tür wird geschlossen.','The door is being closed (action).'],['Zustandspassiv','Die Tür ist geschlossen.','The door is closed (state).'],['Modal + passive (present)','Das Problem kann gelöst werden.','The problem can be solved.'],['Modal + passive (past)','Das Problem konnte gelöst werden.','The problem could be solved.'],['Subordinate clause','…, dass das Problem gelöst werden kann.','…that the problem can be solved.']]},
r:['Zustandspassiv Präteritum: Die Tür war geschlossen.','In subordinate clauses the modal is the last element.'],
e:[['Der Antrag muss persönlich abgegeben werden.','The application has to be handed in in person.'],['Das Geschäft ist sonntags geschlossen.','The shop is closed on Sundays.'],['Die Rechnung sollte sofort bezahlt werden.','The bill should be paid immediately.']],
q:[{q:'Die Arbeit muss heute erledigt ___.',o:['werden','worden','sein'],w:'Modal + participle + werden.'},
{q:'"Das Fenster ist geöffnet" describes:',o:['a state','an action in progress','the future'],w:'sein + participle = Zustandspassiv.'},
{q:'Ich glaube, dass das Problem bald gelöst ___ ___.',o:['werden kann','kann werden','wird können'],w:'In the subordinate clause the modal is last: gelöst werden kann.'}]});

G.push({id:'b2-passive-alternatives',l:'B2',t:'Alternatives to the passive',
s:'man, sich lassen, sein + zu, -bar / -lich.',
x:['German often avoids werden-passive with these equivalent structures. They usually add the idea of **possibility** or **necessity**.'],
tb:{h:['Structure','Meaning','Example','= Passive'],r:[['man + active','general subject','Man spricht hier Deutsch.','Hier wird Deutsch gesprochen.'],['sich lassen + infinitive','can be done','Das Problem lässt sich lösen.','… kann gelöst werden.'],['sein + zu + infinitive','can / must be done','Die Aufgabe ist leicht zu lösen. Die Gebühr ist bar zu zahlen.','… kann / muss … werden.'],['adjective in -bar / -lich','can be done','Das Wasser ist trinkbar. Das ist unverständlich.','… kann getrunken / nicht verstanden werden.']]},
r:['sein + zu can mean "can" or "must": the context decides. Official texts often mean "must": Der Ausweis ist vorzuzeigen.'],
e:[['Die Tür lässt sich nicht öffnen.','The door cannot be opened.'],['Der Antrag ist bis Montag einzureichen.','The application must be submitted by Monday.'],['Seine Schrift ist kaum lesbar.','His handwriting is barely legible.']],
q:[{q:'"Das Gerät kann leicht bedient werden" =',o:['Das Gerät lässt sich leicht bedienen.','Das Gerät lässt leicht bedient.','Das Gerät ist leicht bedient.'],w:'sich lassen + infinitive.'},
{q:'"Die Miete muss bis zum 3. bezahlt werden" =',o:['Die Miete ist bis zum 3. zu bezahlen.','Die Miete hat bis zum 3. zu bezahlen.','Die Miete wird bis zum 3. bezahlbar.'],w:'sein + zu + infinitive.'},
{q:'"Das kann man nicht essen" = Das ist nicht ___.',o:['essbar','essbarlich','gegessen'],w:'-bar = can be done.'}]});

G.push({id:'b2-konjunktiv2-past',l:'B2',t:'Konjunktiv II of the past',
s:'hätte gemacht, wäre gegangen – regrets and missed chances.',
x:['For unreal situations in the past use **hätte / wäre + past participle** (haben/sein chosen as in the Perfekt).','With a modal verb use the **double infinitive**: hätte + infinitive + modal infinitive.'],
tb:{h:['Use','Example'],r:[['Unreal condition (past)','Wenn ich das gewusst hätte, wäre ich nicht gekommen.'],['Regret / wish','Hätte ich doch mehr gelernt!'],['Reproach','Du hättest mich anrufen sollen.'],['Almost happened','Fast hätte ich den Zug verpasst.'],['Modal, subordinate clause','…, obwohl er hätte helfen können.']]},
r:['Double infinitive: Ich hätte früher kommen müssen (I should have come earlier).','In a subordinate clause, hätte comes before the double infinitive: …, dass ich hätte kommen müssen.','The wenn-clause can start with the verb instead: Hätte ich das gewusst, …'],
e:[['Wenn wir früher losgefahren wären, hätten wir den Flug erreicht.','If we had left earlier we would have caught the flight.'],['Das hättest du mir sagen können!','You could have told me that!'],['Ohne deine Hilfe hätte ich es nicht geschafft.','Without your help I would not have managed it.']],
q:[{q:'Wenn ich Zeit gehabt ___, wäre ich gekommen.',o:['hätte','wäre','würde'],w:'haben → hätte + gehabt.'},
{q:'Du ___ früher aufstehen sollen.',o:['hättest','wärest','würdest'],w:'Modal in the past Konjunktiv: hättest + double infinitive.'},
{q:'Wenn sie den Bus nicht verpasst ___, wäre sie pünktlich gewesen.',o:['hätte','wäre','hat'],w:'verpassen takes haben → hätte verpasst.'}]});

G.push({id:'b2-konjunktiv1',l:'B2',t:'Konjunktiv I: indirect speech',
s:'Er sagt, er sei krank – reported speech in news and formal texts.',
x:['**Konjunktiv I** is used to report what someone else said, without taking responsibility for it. It is typical of news, reports and formal writing; in conversation people usually use the indicative or würde.','Form: infinitive stem + Konjunktiv endings (-e, -est, -e, -en, -et, -en). In practice mostly the **er/sie/es** form is used.'],
tb:{h:['Infinitive','er/sie/es','Past (Konjunktiv I)'],r:[['sein','sei (ich sei, du seist, wir seien)','sei gewesen'],['haben','habe','habe gehabt'],['kommen','komme','sei gekommen'],['können','könne','habe … können (rare)'],['werden','werde','—'],['wissen','wisse','habe gewusst']]},
r:['If Konjunktiv I looks the same as the indicative (wir haben, sie kommen), use Konjunktiv II instead: Sie sagen, sie hätten keine Zeit.','Past: Konjunktiv I of haben/sein + participle: Er sagt, er habe das nicht gewusst.','Future: werde + infinitive: Sie sagte, sie werde morgen anrufen.','Indirect questions: Er fragte, ob ich Zeit habe / wann ich komme.'],
e:[['Der Minister sagte, die Lage sei ernst.','The minister said the situation was serious.'],['Sie behauptet, sie habe nichts gesehen.','She claims she saw nothing.'],['Die Firma teilte mit, man werde die Preise senken.','The company announced it would lower prices.']],
q:[{q:'Er sagt, er ___ krank. (sein)',o:['sei','ist','wäre'],w:'Konjunktiv I of sein for er: sei.'},
{q:'Die Kunden sagen, sie ___ keine Informationen bekommen.',o:['hätten','haben','habe'],w:'sie haben = indicative form, so switch to Konjunktiv II hätten.'},
{q:'Sie erklärte, sie ___ morgen kommen.',o:['werde','wird','würde'],w:'Future in indirect speech: werde + infinitive.'}]});

G.push({id:'b2-relative-advanced',l:'B2',t:'Relative clauses with prepositions, genitive and wo/was/wer',
s:'mit dem, dessen, worüber, alles, was …',
x:['A preposition stands **before** the relative pronoun: Das ist die Kollegin, **mit der** ich arbeite.','The genitive relative pronoun (**dessen / deren**) shows possession; the noun after it has no article.','Use **was** after alles, nichts, etwas, vieles, das and superlatives; **wo(r)-** + preposition after these and after whole clauses; **wo** after places; **wer** for "whoever".'],
tb:{h:['Type','Example'],r:[['preposition + relative pronoun','Die Stadt, in der ich wohne, ist klein.'],['genitive','Der Mann, dessen Auto hier steht, ist mein Nachbar.'],['genitive feminine/plural','Die Firma, deren Chef zurückgetreten ist, …'],['was','Das ist alles, was ich weiß. Das Beste, was du tun kannst, …'],['wo(r)- + preposition','Er hat bestanden, worüber er sich sehr freut.'],['wo (place)','Die Stadt, wo ich geboren bin, …'],['wer … (der)','Wer zu spät kommt, (der) muss draußen bleiben.']]},
r:['dessen / deren do not change with the case of the following noun: der Mann, mit dessen Tochter ich studiere.','After a whole clause, use was: Er kam pünktlich, was mich überraschte.'],
e:[['Das ist das Thema, über das wir gesprochen haben.','That is the topic we talked about.'],['Die Autorin, deren Buch ich lese, kommt aus Wien.','The author whose book I am reading is from Vienna.'],['Es gibt nichts, was ich lieber mache.','There is nothing I would rather do.']],
q:[{q:'Das ist der Kollege, ___ Frau Ärztin ist.',o:['dessen','deren','dem'],w:'Masculine possessor → dessen.'},
{q:'Das war das Schönste, ___ ich je gesehen habe.',o:['was','das','welches'],w:'After a superlative noun → was.'},
{q:'Die Leute, ___ ich gewohnt habe, waren nett.',o:['bei denen','bei den','bei die'],w:'Preposition + dative plural relative pronoun denen.'}]});

G.push({id:'b2-n-declension',l:'B2',t:'N-declension (weak masculine nouns)',
s:'der Kunde – den Kunden – dem Kunden – des Kunden.',
x:['A group of masculine nouns adds **-(e)n in every case except the nominative singular**. Most refer to people or animals.'],
tb:{h:['Case','der Kollege','der Student','der Mensch'],r:[['Nominative','der Kollege','der Student','der Mensch'],['Accusative','den Kollegen','den Studenten','den Menschen'],['Dative','dem Kollegen','dem Studenten','dem Menschen'],['Genitive','des Kollegen','des Studenten','des Menschen'],['Plural','die Kollegen','die Studenten','die Menschen']]},
r:['Masculine nouns ending in -e: der Junge, der Kunde, der Löwe, der Neffe, der Deutsche (adjective noun, different pattern).','Foreign masculine nouns in -ant, -ent, -ist, -at, -oge, -soph: der Praktikant, der Patient, der Journalist, der Soldat, der Biologe.','Also: der Herr (den Herrn), der Mensch, der Nachbar, der Bauer, der Held, der Bär.','A few add -ns in the genitive: der Name → des Namens, der Gedanke, der Glaube, der Buchstabe.'],
e:[['Ich habe einen Kunden angerufen.','I called a customer.'],['Kannst du dem Praktikanten helfen?','Can you help the intern?'],['Sehr geehrter Herr Müller … Ich schreibe Herrn Müller.','Dear Mr Müller … I am writing to Mr Müller.']],
q:[{q:'Ich frage den ___. (der Polizist)',o:['Polizisten','Polizist','Polizists'],w:'-ist nouns are n-nouns: den Polizisten.'},
{q:'Das ist das Auto meines ___. (der Nachbar)',o:['Nachbarn','Nachbars','Nachbar'],w:'Nachbar is an n-noun: des Nachbarn.'},
{q:'Wie ist die Bedeutung des ___? (der Name)',o:['Namens','Namen','Names'],w:'Name takes -ns in the genitive.'}]});

G.push({id:'b2-participles-adjectives',l:'B2',t:'Participles used as adjectives',
s:'das lachende Kind, das gekochte Ei.',
x:['Both participles can be used like adjectives before a noun, with normal adjective endings.','**Partizip I** (infinitive + **d**) is active and simultaneous: das **schlafende** Baby (the baby that is sleeping).','**Partizip II** is passive or completed: das **reparierte** Auto (the car that has been repaired), der **angekommene** Zug.'],
tb:{h:['Relative clause','Participle'],r:[['die Preise, die steigen','die steigenden Preise'],['ein Hund, der bellt','ein bellender Hund'],['das Brot, das frisch gebacken wurde','das frisch gebackene Brot'],['die Gäste, die angekommen sind','die angekommenen Gäste']]},
r:['Partizip I can also be used as an adverb: Sie kam lachend herein.','Participles can be nouns: der Reisende (the traveller), die Angestellten (employees), der Vorgesetzte – with adjective endings.'],
e:[['Wegen der steigenden Kosten müssen wir sparen.','Because of rising costs we have to save.'],['Das gestohlene Fahrrad wurde gefunden.','The stolen bike was found.'],['Alle Reisenden müssen aussteigen.','All passengers must get off.']],
q:[{q:'das Kind, das weint → das ___ Kind',o:['weinende','geweinte','weinte'],w:'Active and simultaneous → Partizip I + ending.'},
{q:'die Briefe, die geschrieben wurden → die ___ Briefe',o:['geschriebenen','schreibenden','geschriebene'],w:'Passive → Partizip II; plural after die → -en.'},
{q:'Ein ___ (laufen) Motor macht Lärm.',o:['laufender','gelaufener','laufende'],w:'Partizip I; masculine after ein → -er.'}]});

G.push({id:'b2-futur2',l:'B2',t:'Futur II',
s:'wird … gemacht haben: completed in the future, or assumed about the past.',
x:['**Futur II** = werden + past participle + haben/sein. It is mostly used to **assume** that something has already happened, often with wohl or sicher. It can also say that something will be finished by a future point.'],
tb:{h:['Use','Example'],r:[['assumption about the past','Er wird den Zug wohl verpasst haben. (He has probably missed the train.)'],['completed by a future time','Bis Freitag werde ich den Bericht geschrieben haben.'],['with sein','Sie wird schon nach Hause gegangen sein.']]},
r:['Everyday German often uses the Perfekt instead: Bis Freitag habe ich den Bericht geschrieben.'],
e:[['Keine Sorge, sie wird den Termin nicht vergessen haben.','Don\'t worry, she won\'t have forgotten the appointment.'],['In zehn Jahren werden wir das Haus abbezahlt haben.','In ten years we will have paid off the house.']],
q:[{q:'Er ist nicht da. Er ___ wohl schon gegangen ___.',o:['wird … sein','wird … haben','hat … sein'],w:'gehen takes sein → wird gegangen sein.'},
{q:'"Sie wird es vergessen haben" usually means:',o:['She has probably forgotten it.','She will forget it.','She had forgotten it.'],w:'Futur II + assumption about the past.'},
{q:'Bis morgen ___ ich alles erledigt haben.',o:['werde','wird','würde'],w:'ich werde.'}]});

G.push({id:'b2-connectors',l:'B2',t:'Connectors: concession, cause, consequence',
s:'obwohl / trotzdem, weil / deshalb, sodass, so … dass.',
x:['German has pairs of connectors with the same meaning but different word order: **conjunctions** (verb at the end), **adverbs** (take position 1, so the verb follows directly), and **prepositions**.'],
tb:{h:['Meaning','Subordinating (verb last)','Adverb (verb next)','Preposition'],r:[['cause','weil, da','deshalb, deswegen, daher, darum','wegen, aufgrund (+ Gen.)'],['concession','obwohl, obgleich','trotzdem, dennoch','trotz (+ Gen.)'],['consequence','sodass, so … dass','folglich, also','—'],['condition','wenn, falls, sofern','sonst, andernfalls','bei (+ Dat.), im Falle (+ Gen.)'],['contrast','während, wohingegen','jedoch, dagegen','im Gegensatz zu']]},
r:['Obwohl es regnet, gehen wir spazieren. = Es regnet. Trotzdem gehen wir spazieren. = Trotz des Regens gehen wir spazieren.','da is used for a known reason, often at the start: Da du schon da bist, können wir anfangen.'],
e:[['Er war krank, deshalb konnte er nicht kommen.','He was ill, so he could not come.'],['Es war so kalt, dass der See zufror.','It was so cold that the lake froze.'],['Obwohl sie müde war, arbeitete sie weiter.','Although she was tired she kept working.']],
q:[{q:'Es regnete. ___ fuhren wir los.',o:['Trotzdem','Obwohl','Trotz'],w:'Adverb in position 1, verb follows.'},
{q:'___ des Streiks fiel der Zug aus.',o:['Wegen','Weil','Deshalb'],w:'Preposition + genitive.'},
{q:'Er sprach sehr leise, ___ niemand ihn verstand.',o:['sodass','deshalb','damit'],w:'Consequence, verb last → sodass.'}]});

G.push({id:'b2-genitive-prepositions',l:'B2',t:'Prepositions with the genitive',
s:'wegen, trotz, während, aufgrund, innerhalb, außerhalb, statt …',
x:['These prepositions take the **genitive**, especially in written German. In speech, wegen, trotz and während are often used with the dative.'],
tb:{h:['Preposition','Meaning','Example'],r:[['wegen','because of','wegen des Wetters'],['trotz','despite','trotz der Kälte'],['während','during','während des Urlaubs'],['aufgrund','due to','aufgrund einer Krankheit'],['statt / anstatt','instead of','statt eines Briefes'],['innerhalb / außerhalb','within / outside','innerhalb einer Woche, außerhalb der Stadt'],['infolge','as a result of','infolge des Unfalls'],['laut (often + Dat.)','according to','laut dem Bericht / laut Bericht']]},
r:['wegen + pronoun: meinetwegen, deinetwegen (for my sake / as far as I am concerned).','Plural without article and without adjective: switch to von or dative: innerhalb von zwei Tagen.'],
e:[['Während der Besprechung bitte keine Handys.','No phones during the meeting, please.'],['Aufgrund technischer Probleme fällt der Flug aus.','Due to technical problems the flight is cancelled.'],['Innerhalb eines Jahres hat sie Deutsch gelernt.','She learned German within one year.']],
q:[{q:'Während ___ Fahrt schlief ich.',o:['der','die','dem'],w:'während + genitive; die Fahrt → der Fahrt.'},
{q:'Trotz ___ Verspätung kamen wir rechtzeitig an.',o:['der','die','den'],w:'trotz + genitive feminine → der.'},
{q:'Innerhalb ___ drei Tagen war alles erledigt.',o:['von','der','des'],w:'Plural without article (Tagen = dative) → innerhalb von + dative.'}]});

G.push({id:'b2-particles',l:'B2',t:'Modal particles',
s:'doch, mal, ja, eben, halt, denn, wohl – the tone of spoken German.',
x:['Modal particles have no direct translation. They make speech sound natural and add emotion: softening, surprise, impatience, shared knowledge. They are unstressed and sit in the middle of the sentence.'],
tb:{h:['Particle','Effect','Example'],r:[['mal','softens a request','Kannst du mal kommen?'],['doch','urging, reproach, or "after all"','Komm doch mit! Das weißt du doch!'],['ja','shared knowledge, surprise','Das ist ja toll! Du weißt ja, wie er ist.'],['denn','interest in a question','Wie geht es dir denn?'],['eben / halt','resignation: that\'s how it is','Das ist eben so. Dann machen wir es halt morgen.'],['wohl','assumption','Er ist wohl krank.'],['schon','reassurance, concession','Das wird schon klappen.'],['eigentlich','by the way, actually','Wie heißt du eigentlich?']]},
r:['Particles are combined in fixed order: doch mal, ja wohl, denn eigentlich.','denn in this sense only appears in questions.'],
e:[['Setz dich doch!','Do sit down!'],['Was machst du denn hier?','What are you doing here?'],['Ich kann halt nicht früher kommen.','I just can\'t come any earlier.']],
q:[{q:'Which sentence sounds like a friendly request?',o:['Gib mir mal das Salz.','Gib mir das Salz.','Gib mir halt das Salz.'],w:'mal softens requests.'},
{q:'"Das ist ja interessant!" expresses:',o:['surprise','resignation','a question'],w:'ja in exclamations shows surprise.'},
{q:'"Dann gehen wir halt zu Fuß" means:',o:['Well then, we will just walk.','We are definitely walking.','Shall we walk?'],w:'halt = resignation, "just".'}]});
/* ===================== C1 ===================== */
G.push({id:'c1-extended-participles',l:'C1',t:'Extended participial attributes',
s:'die seit Jahren steigenden Mieten – a whole relative clause before the noun.',
x:['Formal and academic German often packs a relative clause **between the article and the noun**, built around a participle. To read it, find the article, jump to its noun, then read the middle part as a relative clause.'],
tb:{h:['Relative clause','Extended participial attribute'],r:[['die Mieten, die seit Jahren steigen','die seit Jahren steigenden Mieten'],['der Vertrag, der gestern unterschrieben wurde','der gestern unterschriebene Vertrag'],['die Studie, die im Mai veröffentlicht worden ist','die im Mai veröffentlichte Studie'],['ein Problem, das schnell gelöst werden muss','ein schnell zu lösendes Problem']]},
r:['Partizip I = active, simultaneous (steigend); Partizip II = passive or completed (unterschrieben, angekommen).','zu + Partizip I = must / can be done (Gerundiv): die zu erledigenden Aufgaben.','The adverbs and objects of the clause keep their order before the participle.'],
e:[['Die von der Regierung beschlossenen Maßnahmen treten im Januar in Kraft.','The measures adopted by the government come into force in January.'],['Der in Berlin lebende Autor hat einen neuen Roman veröffentlicht.','The author, who lives in Berlin, has published a new novel.'],['Die noch zu klärenden Fragen besprechen wir morgen.','We will discuss the questions still to be clarified tomorrow.']],
q:[{q:'die Kosten, die ständig steigen → die ___ Kosten',o:['ständig steigenden','ständig gestiegenen','steigenden ständig'],w:'Active and ongoing → Partizip I; the adverb stays before it.'},
{q:'"der vor zwei Jahren gegründete Verein" means:',o:['the club that was founded two years ago','the club that will be founded in two years','the club that founds things every two years'],w:'Partizip II = passive / completed.'},
{q:'"die zu prüfenden Unterlagen" =',o:['die Unterlagen, die geprüft werden müssen','die Unterlagen, die geprüft worden sind','die Unterlagen, die prüfen'],w:'zu + Partizip I = must be done.'}]});

G.push({id:'c1-nominalisation',l:'C1',t:'Nominal style vs. verbal style',
s:'Turning clauses into noun phrases – and back.',
x:['Written, academic and official German prefers the **nominal style**: actions are expressed by nouns, connected with prepositions. Spoken German prefers the **verbal style** with clauses. At C1 you need to switch between the two.'],
tb:{h:['Verbal style (clause)','Nominal style (noun phrase)'],r:[['weil die Preise gestiegen sind','wegen des Anstiegs der Preise'],['obwohl es stark regnete','trotz des starken Regens'],['wenn man die Regeln nicht beachtet','bei Nichtbeachtung der Regeln'],['nachdem er das Studium abgeschlossen hatte','nach Abschluss seines Studiums'],['um die Qualität zu verbessern','zur Verbesserung der Qualität'],['während wir verhandelten','während der Verhandlungen']]},
r:['Subject of the clause → genitive or von: die Firma expandiert → die Expansion der Firma.','Accusative object → genitive: man bekämpft die Armut → die Bekämpfung der Armut.','Adverb → adjective: Er reagierte schnell → seine schnelle Reaktion.','Typical noun endings: -ung, -heit/-keit, -tion, nominalised infinitive (das Lesen).'],
e:[['Nach der Unterzeichnung des Vertrags begann die Zusammenarbeit.','After the contract was signed, the cooperation began.'],['Zur Vermeidung von Missverständnissen bitten wir um schriftliche Bestätigung.','To avoid misunderstandings, please confirm in writing.']],
q:[{q:'"weil er krank war" (nominal style) =',o:['wegen seiner Krankheit','trotz seiner Krankheit','bei seiner Krankheit'],w:'weil → wegen + genitive.'},
{q:'"um Kosten zu senken" =',o:['zur Senkung der Kosten','zum Senken Kosten','für Kostensenkend'],w:'um … zu → zu + nominalisation + genitive.'},
{q:'"bei Abschluss des Projekts" (verbal style) =',o:['wenn das Projekt abgeschlossen wird','obwohl das Projekt abgeschlossen ist','weil das Projekt abschließt'],w:'bei often = wenn (when / if).'}]});

G.push({id:'c1-funktionsverbgefuege',l:'C1',t:'Noun-verb collocations (Funktionsverbgefüge)',
s:'zur Verfügung stellen, in Frage kommen, Kritik üben.',
x:['A **Funktionsverbgefüge** is a fixed combination of a noun and a "light" verb that together mean the same as a simple verb. They are typical of formal and written German and must be learned as units.'],
tb:{h:['Collocation','Simple verb / meaning'],r:[['eine Entscheidung treffen','entscheiden'],['zur Verfügung stellen','bereitstellen (make available)'],['in Frage kommen','möglich sein (be an option)'],['in Frage stellen','bezweifeln (question)'],['zum Ausdruck bringen','ausdrücken'],['in Kraft treten','gültig werden (come into force)'],['Kritik üben an','kritisieren'],['Bezug nehmen auf','sich beziehen auf'],['in Anspruch nehmen','nutzen (make use of)'],['zur Sprache bringen','ansprechen (raise a topic)'],['Rücksicht nehmen auf','berücksichtigen'],['in Betracht ziehen','erwägen (consider)']]},
r:['Some have a passive meaning: zur Diskussion stehen (= diskutiert werden), Anerkennung finden (= anerkannt werden).','The verb is often in position 2 and the noun part at the end, forming a sentence bracket: Wir stellen Ihnen die Unterlagen zur Verfügung.'],
e:[['Das Gesetz tritt am 1. Januar in Kraft.','The law comes into force on 1 January.'],['Für diese Stelle kommen nur zwei Bewerber in Frage.','Only two applicants are being considered for this position.'],['Sie brachte ihre Enttäuschung deutlich zum Ausdruck.','She clearly expressed her disappointment.']],
q:[{q:'Wir müssen heute eine Entscheidung ___.',o:['treffen','machen','nehmen'],w:'eine Entscheidung treffen.'},
{q:'"Das kommt nicht in Frage" means:',o:['That is out of the question.','That is a question.','That is not asked.'],w:'nicht in Frage kommen = not an option.'},
{q:'Die Firma ___ den Mitarbeitern Laptops zur Verfügung.',o:['stellt','gibt','setzt'],w:'zur Verfügung stellen.'}]});

G.push({id:'c1-subjective-modals',l:'C1',t:'Subjective use of modal verbs',
s:'Er soll reich sein. Sie muss krank sein. Das dürfte stimmen.',
x:['Modal verbs can express the speaker\'s **assessment** of how likely something is, or report a **claim**, instead of obligation or ability.'],
tb:{h:['Modal','Meaning','Example'],r:[['muss','I am almost sure (≈ 90 %)','Das Licht ist an, er muss zu Hause sein.'],['dürfte','probably (≈ 75 %)','Das dürfte kein Problem sein.'],['kann / könnte','possibly (≈ 50 %)','Sie könnte im Stau stehen.'],['kann nicht','impossible','Das kann nicht stimmen.'],['soll','others say so (reported)','Der Film soll sehr gut sein.'],['will','the subject claims (doubtful)','Er will das allein geschafft haben.']]},
r:['For the past, combine the modal with the past infinitive (participle + haben/sein): Er muss den Zug verpasst haben. Sie soll in Paris gewesen sein.','Compare: Er hat den Zug verpassen müssen (objective: he was forced to) vs. Er muss den Zug verpasst haben (subjective: he has surely missed it).'],
e:[['Das muss ein Missverständnis sein.','That must be a misunderstanding.'],['Der Täter soll über die Grenze geflohen sein.','The perpetrator is said to have fled across the border.'],['Er will nichts gewusst haben.','He claims he knew nothing.']],
q:[{q:'"Sie soll sehr reich sein" means:',o:['People say she is very rich.','She should be very rich.','She wants to be very rich.'],w:'Subjective sollen = report of what others say.'},
{q:'Er ist nicht gekommen. Er ___ krank sein.',o:['muss','soll','will'],w:'Speaker\'s strong conclusion → muss.'},
{q:'"Er will den Unfall nicht gesehen haben" implies:',o:['He claims he did not see it, and the speaker doubts it.','He did not want to see it.','He will not see it.'],w:'Subjective wollen = doubtful claim by the subject.'}]});

G.push({id:'c1-als-ob',l:'C1',t:'Unreal comparisons: als ob, als wenn, als',
s:'Er tut so, als ob er alles wüsste.',
x:['**als ob / als wenn** + Konjunktiv II (verb at the end) express an unreal comparison: something seems to be the case but is not.','**als** alone + Konjunktiv II puts the verb **directly after als**.'],
tb:{h:['Structure','Example'],r:[['als ob … (verb last)','Er tut so, als ob er krank wäre.'],['als wenn … (verb last)','Sie sieht aus, als wenn sie nicht geschlafen hätte.'],['als + verb …','Er tut so, als wäre er krank.'],['past','Er redet, als ob er dabei gewesen wäre.']]},
r:['Typical main clauses: so tun, als ob; aussehen, als ob; es scheint, als ob; sich anfühlen, als ob.','In spoken German, Konjunktiv I or even the indicative also occurs after als ob, but Konjunktiv II is the safe standard.'],
e:[['Es sieht aus, als ob es gleich regnen würde.','It looks as if it is going to rain.'],['Er behandelt mich, als wäre ich ein Kind.','He treats me as if I were a child.'],['Mir kommt es vor, als hätte ich ihn schon mal gesehen.','I feel as if I had seen him before.']],
q:[{q:'Er tut so, als ob er nichts ___. (wissen)',o:['wüsste','weiß','wisse'],w:'als ob + Konjunktiv II, verb at the end.'},
{q:'Sie lacht, als ___ sie keine Sorgen.',o:['hätte','ob hätte','hat'],w:'als + verb directly after it.'},
{q:'Er spricht, als ob er dort ___ ___.',o:['gewesen wäre','wäre gewesen','war gewesen'],w:'Past unreal: participle + wäre at the end.'}]});

G.push({id:'c1-advanced-connectors',l:'C1',t:'Advanced connectors',
s:'indem, zumal, insofern als, es sei denn, wohingegen, sofern, geschweige denn.',
x:['C1 texts use precise connectors to express how ideas relate.'],
tb:{h:['Connector','Meaning','Example'],r:[['indem (verb last)','by doing (method)','Man spart Energie, indem man das Licht ausschaltet.'],['dadurch, dass','by the fact that','Dadurch, dass er viel übte, verbesserte er sich.'],['zumal (verb last)','especially since','Ich bleibe zu Hause, zumal es regnet.'],['insofern / insoweit als','in so far as','Er hat recht, insofern als die Zahlen stimmen.'],['es sei denn','unless','Wir fahren morgen, es sei denn, es schneit.'],['sofern / soweit','provided that / as far as','Sofern nichts dazwischenkommt, sind wir pünktlich.'],['wohingegen / während','whereas','Er ist ruhig, wohingegen seine Schwester laut ist.'],['geschweige denn','let alone','Er kann nicht kochen, geschweige denn backen.'],['ganz zu schweigen von','not to mention','… ganz zu schweigen von den Kosten.']]},
r:['indem answers "wie?" (how), not "while".','es sei denn is followed by a comma and a main clause, or by dass.'],
e:[['Sie hat das Problem gelöst, indem sie den Kunden direkt anrief.','She solved the problem by calling the customer directly.'],['Wir verschieben das Treffen nicht, es sei denn, der Chef ist krank.','We are not postponing the meeting unless the boss is ill.']],
q:[{q:'Man lernt eine Sprache am besten, ___ man sie spricht.',o:['indem','während','sodass'],w:'Method (how?) → indem.'},
{q:'Ich komme mit, ___ ich habe keine Zeit.',o:['es sei denn','zumal','indem'],w:'unless → es sei denn + main clause.'},
{q:'Er spricht kaum Englisch, ___ denn Chinesisch.',o:['geschweige','zumal','insofern'],w:'let alone → geschweige denn.'}]});

G.push({id:'c1-conditionals-without-wenn',l:'C1',t:'Conditional clauses without wenn',
s:'Sollte es regnen, … / Hätte ich das gewusst, …',
x:['A conditional clause can drop **wenn** and start with the **conjugated verb** instead. The main clause often begins with **dann** or **so**.','**Sollte** at the start expresses an unlikely or polite condition ("should it …").'],
tb:{h:['With wenn','Without wenn'],r:[['Wenn du Hilfe brauchst, ruf mich an.','Brauchst du Hilfe, (dann) ruf mich an.'],['Wenn es morgen regnen sollte, …','Sollte es morgen regnen, …'],['Wenn ich das gewusst hätte, …','Hätte ich das gewusst, …'],['Wenn der Fall eintritt, dass …','Im Falle, dass … / Falls …']]},
r:['In business letters: Sollten Sie Fragen haben, stehen wir Ihnen gern zur Verfügung.','Other conditional expressions: vorausgesetzt, dass; unter der Bedingung, dass; angenommen, dass; im Falle (+ Gen.).'],
e:[['Sollten Sie verhindert sein, sagen Sie bitte rechtzeitig ab.','Should you be unable to attend, please cancel in good time.'],['Wäre ich an deiner Stelle, würde ich das Angebot annehmen.','If I were you I would accept the offer.']],
q:[{q:'___ Sie Fragen haben, melden Sie sich bitte.',o:['Sollten','Wenn sollten','Solltet'],w:'Verb first; formal Sie → Sollten.'},
{q:'"Hätten wir mehr Zeit gehabt, …" =',o:['Wenn wir mehr Zeit gehabt hätten, …','Weil wir mehr Zeit hatten, …','Obwohl wir mehr Zeit hätten, …'],w:'Verb-first conditional.'},
{q:'Which sentence is correct?',o:['Kommt er zu spät, fangen wir ohne ihn an.','Kommt er zu spät, wir fangen ohne ihn an.','Er kommt zu spät, fangen wir ohne ihn an.'],w:'Verb-first conditional, then the main clause with its verb first.'}]});

G.push({id:'c1-double-infinitive',l:'C1',t:'Double infinitive (Ersatzinfinitiv)',
s:'Ich habe arbeiten müssen. …, dass ich habe arbeiten müssen.',
x:['When a modal verb (or lassen, sehen, hören, helfen, brauchen) is used with another infinitive in the Perfekt, the participle is replaced by the **infinitive** of the modal: the **double infinitive**.'],
tb:{h:['Clause','Example'],r:[['main clause','Ich habe gestern lange arbeiten müssen.'],['with lassen','Wir haben das Auto reparieren lassen.'],['with sehen / hören','Ich habe ihn kommen sehen / hören.'],['subordinate clause','…, weil ich gestern lange habe arbeiten müssen.'],['Futur','Er wird morgen kommen müssen. / …, dass er morgen wird kommen müssen.']]},
r:['In a subordinate clause the auxiliary (habe, hätte, wird) comes **before** the double infinitive, not at the very end.','Without another infinitive the normal participle is used: Ich habe das nicht gewollt / gekonnt.'],
e:[['Sie hat ihren Pass verlängern lassen.','She had her passport renewed.'],['Ich weiß, dass ich mich hätte entschuldigen sollen.','I know I should have apologised.']],
q:[{q:'Ich ___ gestern zum Arzt gehen ___.',o:['habe … müssen','habe … gemusst','bin … müssen'],w:'Modal + infinitive in the Perfekt → double infinitive.'},
{q:'…, weil er nicht ___ ___ ___.',o:['hat kommen können','kommen können hat','kommen gekonnt hat'],w:'Subordinate clause: auxiliary before the double infinitive.'},
{q:'Ich habe das nicht ___. (without another verb)',o:['gewollt','wollen','gewollen'],w:'No second infinitive → normal participle.'}]});

G.push({id:'c1-formal-prepositions',l:'C1',t:'Formal prepositions',
s:'angesichts, bezüglich, hinsichtlich, mittels, zwecks, zufolge …',
x:['Official, legal and business German uses many genitive prepositions that sound formal. Recognise them in reading and use them in formal writing.'],
tb:{h:['Preposition','Meaning','Example'],r:[['angesichts','in view of','angesichts der Lage'],['bezüglich / hinsichtlich','regarding','bezüglich Ihrer Anfrage'],['mittels / mithilfe','by means of','mittels einer Umfrage'],['zwecks','for the purpose of','zwecks Klärung'],['anlässlich','on the occasion of','anlässlich seines Jubiläums'],['seitens','on the part of','seitens der Behörden'],['ungeachtet','regardless of','ungeachtet der Kritik'],['zufolge (after the noun, + Dat.)','according to','dem Bericht zufolge'],['entsprechend / gemäß (+ Dat.)','in accordance with','gemäß den Vorschriften'],['zugunsten / zulasten','in favour of / at the expense of','zugunsten der Kunden']]},
r:['zufolge, entsprechend and gemäß take the dative; zufolge follows its noun.','Nouns without article after zwecks and bezüglich often lose the genitive ending: zwecks Klärung.'],
e:[['Bezüglich Ihrer E-Mail vom 3. Mai teilen wir Ihnen mit, …','Regarding your e-mail of 3 May, we inform you that …'],['Angesichts der hohen Kosten wurde das Projekt gestoppt.','In view of the high costs the project was stopped.'],['Neuesten Umfragen zufolge sinkt die Arbeitslosigkeit.','According to the latest surveys unemployment is falling.']],
q:[{q:'___ der schwierigen Lage bleiben wir optimistisch.',o:['Ungeachtet','Zufolge','Mittels'],w:'regardless of → ungeachtet.'},
{q:'Dem Wetterbericht ___ wird es morgen sonnig.',o:['zufolge','gemäß','angesichts'],w:'zufolge follows its dative noun.'},
{q:'"hinsichtlich" means:',o:['with regard to','despite','instead of'],w:'hinsichtlich = bezüglich = regarding.'}]});

/* ===================== C2 ===================== */
G.push({id:'c2-konjunktiv1-advanced',l:'C2',t:'Konjunktiv I beyond reported speech',
s:'Es lebe …, man nehme …, sei es … oder …',
x:['Besides indirect speech, Konjunktiv I survives in fixed and formal uses: **wishes** and **instructions** in the 3rd person, **concessive** formulas, and mathematical or academic **assumptions**.'],
tb:{h:['Use','Example','Meaning'],r:[['wish','Es lebe die Freiheit! Gott sei Dank!','Long live … / Thank God'],['instruction (recipes, manuals)','Man nehme 200 g Mehl.','Take 200 g of flour.'],['assumption','Gegeben sei ein Dreieck ABC.','Let ABC be a triangle.'],['concession','Sei es aus Angst oder aus Faulheit – er kam nicht.','Whether out of fear or laziness …'],['concession','Wie dem auch sei, …','Be that as it may …'],['fixed','Koste es, was es wolle.','Whatever it costs.']]},
r:['In long reported passages, journalists keep Konjunktiv I in every clause to stay neutral, and switch to Konjunktiv II only where forms coincide with the indicative.','Konjunktiv I in damit-clauses is archaic: …, damit er es sehe.'],
e:[['Es sei darauf hingewiesen, dass …','It should be pointed out that …'],['Seien Sie versichert, dass wir Ihr Anliegen prüfen.','Rest assured that we will examine your request.'],['Er will das Projekt fortführen, koste es, was es wolle.','He wants to continue the project, whatever the cost.']],
q:[{q:'"Man nehme zwei Eier" is typical of:',o:['a recipe','a news report','a question'],w:'Konjunktiv I for instructions.'},
{q:'"Wie dem auch sei" means:',o:['Be that as it may','How are you','As it should be'],w:'Fixed concessive formula.'},
{q:'Es ___ darauf hingewiesen, dass die Frist abläuft.',o:['sei','ist','wäre'],w:'Formal Konjunktiv I: Es sei darauf hingewiesen.'}]});

G.push({id:'c2-mittelfeld',l:'C2',t:'Word order in the middle field',
s:'Pronouns first, TeKaMoLo, and where nicht goes.',
x:['The **Mittelfeld** is everything between the conjugated verb and the end of the sentence bracket. Its order is flexible, but follows tendencies that native speakers feel strongly.'],
tb:{h:['Tendency','Example'],r:[['Pronouns before nouns; pronoun order: nominative – accusative – dative','Gestern hat er es ihm gegeben.'],['Two nouns: dative before accusative','Ich habe meiner Schwester das Buch geschenkt.'],['Known information before new information','Das Buch habe ich gestern einem Kollegen gegeben.'],['Adverbials: Temporal – Kausal – Modal – Lokal (TeKaMoLo)','Ich fahre morgen wegen der Konferenz mit dem Zug nach Wien.'],['Definite objects before nicht; indefinite objects are negated with kein','Ich habe den Brief nicht gelesen. / Ich habe keinen Brief gelesen.'],['nicht before the second part of the bracket, adjectives, prepositional objects','Ich habe nicht an dich gedacht.']]},
r:['The element with the most stress and new information tends to the end of the Mittelfeld.','Moving an element to position 1 (Vorfeld) gives it emphasis or links it to the previous sentence.'],
e:[['Er hat es ihr gestern aus Versehen im Büro gesagt.','He told her yesterday by mistake in the office.'],['Den Termin habe ich leider vergessen.','I am afraid I forgot the appointment.']],
q:[{q:'Which order is most natural?',o:['Ich gebe es dir morgen.','Ich gebe dir es morgen.','Ich gebe morgen dir es.'],w:'Pronouns: accusative before dative.'},
{q:'Which order is most natural?',o:['Wir fahren heute wegen des Streiks mit dem Auto zur Arbeit.','Wir fahren zur Arbeit mit dem Auto heute wegen des Streiks.','Wir fahren mit dem Auto heute zur Arbeit wegen des Streiks.'],w:'TeKaMoLo: time, reason, manner, place.'},
{q:'Choose the correct negation:',o:['Ich habe das Buch nicht gelesen.','Ich habe nicht das Buch gelesen.','Ich nicht habe das Buch gelesen.'],w:'General negation: nicht after a definite object, before the participle.'}]});

G.push({id:'c2-ausklammerung',l:'C2',t:'Ausklammerung and the Nachfeld',
s:'Putting elements after the closing bracket for clarity and emphasis.',
x:['Normally the sentence bracket closes the clause. Some elements may be placed **after** the closing part, in the **Nachfeld**. This is called **Ausklammerung**.'],
tb:{h:['Typically placed in the Nachfeld','Example'],r:[['subordinate and infinitive clauses','Ich habe vergessen, dich anzurufen.'],['comparisons with als / wie','Er ist schneller gelaufen als alle anderen.'],['long prepositional phrases (style choice)','Wir haben lange diskutiert über die Zukunft des Unternehmens.'],['afterthoughts in speech','Ich habe ihn gesehen, gestern.'],['for emphasis','Gewonnen hat er – und zwar deutlich.']]},
r:['Never put the direct object or a simple adverb in the Nachfeld in formal writing.','Ausklammerung avoids long brackets and makes complex sentences easier to process.'],
e:[['Sie hat mehr erreicht als erwartet.','She achieved more than expected.'],['Wir müssen uns entscheiden zwischen zwei schlechten Optionen.','We have to choose between two bad options.']],
q:[{q:'Which sentence uses the Nachfeld correctly?',o:['Er hat mehr gegessen als ich.','Er hat als ich mehr gegessen.','Er hat mehr als ich gegessen hat.'],w:'Comparisons with als typically go to the Nachfeld.'},
{q:'Which element should NOT go into the Nachfeld in formal writing?',o:['the direct object','a dass-clause','a comparison with als'],w:'Objects stay in the Mittelfeld.'},
{q:'Ausklammerung mainly helps to:',o:['avoid long sentence brackets','form the passive','mark the genitive'],w:'It shortens the bracket and adds emphasis.'}]});

G.push({id:'c2-gerundive',l:'C2',t:'The gerundive: zu + Partizip I',
s:'die zu erwartenden Kosten – costs that are to be expected.',
x:['**zu + Partizip I** before a noun expresses **necessity or possibility** in a passive sense. It is the attributive form of **sein + zu + infinitive**.'],
tb:{h:['sein + zu','Gerundive'],r:[['Die Kosten sind zu erwarten.','die zu erwartenden Kosten'],['Das Problem ist schwer zu lösen.','das schwer zu lösende Problem'],['Die Formulare sind auszufüllen.','die auszufüllenden Formulare'],['Die Frage ist nicht zu beantworten.','die nicht zu beantwortende Frage']]},
r:['Separable verbs put zu inside: auszufüllend, anzuwendend.','Very common in legal and administrative texts: die zu zahlende Gebühr, der einzuhaltende Termin.'],
e:[['Die einzuhaltenden Fristen finden Sie im Anhang.','You will find the deadlines to be met in the appendix.'],['Das ist ein nicht zu unterschätzendes Risiko.','That is a risk not to be underestimated.']],
q:[{q:'die Aufgaben, die erledigt werden müssen → die ___ Aufgaben',o:['zu erledigenden','erledigten','erledigenden'],w:'Necessity, passive → zu + Partizip I.'},
{q:'"ein nicht zu übersehender Fehler" means a mistake that:',o:['cannot be overlooked','was overlooked','is overlooking'],w:'nicht zu + Partizip I = cannot be done.'},
{q:'Gerundive of "anwenden":',o:['anzuwendend','zu anwendend','angewendet'],w:'Separable: an + zu + wendend.'}]});

G.push({id:'c2-participial-clauses',l:'C2',t:'Participial clauses',
s:'Zu Hause angekommen, rief er sofort an.',
x:['A participle with its complements can form a **short clause** without a subject or conjugated verb. It replaces a temporal, causal or modal subordinate clause and must have the **same subject** as the main clause.'],
tb:{h:['Full clause','Participial clause'],r:[['Nachdem er zu Hause angekommen war, rief er an.','Zu Hause angekommen, rief er an.'],['Weil sie vom Lärm geweckt worden war, stand sie auf.','Vom Lärm geweckt, stand sie auf.'],['Wenn man es genau betrachtet, …','Genau betrachtet, …'],['Sie ging, während sie ein Lied sang.','Ein Lied singend, ging sie.']]},
r:['Fixed expressions: offen gesagt, streng genommen, kurz gesagt, abgesehen davon, im Grunde genommen, verglichen mit.','Avoid "dangling" participles: the implied subject must be the subject of the main clause.'],
e:[['Streng genommen hast du recht.','Strictly speaking, you are right.'],['In Berlin geboren, wuchs sie in München auf.','Born in Berlin, she grew up in Munich.'],['Verglichen mit dem Vorjahr ist der Umsatz gestiegen.','Compared with last year, turnover has risen.']],
q:[{q:'"Offen gesagt, …" means:',o:['Frankly speaking, …','Openly said by someone, …','Said in the open, …'],w:'Fixed participial expression.'},
{q:'"Im Hotel angekommen, …" corresponds to:',o:['Nachdem ich im Hotel angekommen war, …','Während ich im Hotel ankomme, …','Damit ich im Hotel ankomme, …'],w:'Partizip II clause = completed action before the main clause.'},
{q:'Which is correct?',o:['Müde von der Reise, ging sie früh schlafen.','Müde von der Reise, das Bett war gemütlich.','Von der Reise müde, war das Hotel teuer.'],w:'The participial clause must refer to the subject of the main clause.'}]});

G.push({id:'c2-korrelate',l:'C2',t:'Correlates: es and da-compounds pointing ahead',
s:'Ich bestehe darauf, dass … / Es freut mich, dass …',
x:['A **correlate** is a placeholder in the main clause that points to a following subordinate or infinitive clause. **es** stands for a subject or object clause; **da(r)- + preposition** stands for a prepositional object.'],
tb:{h:['Correlate','Example','Obligatory?'],r:[['es (subject clause)','Es ist wichtig, dass wir pünktlich sind.','Drops when the clause comes first: Dass wir pünktlich sind, ist wichtig.'],['es (object clause)','Ich bedauere es, dass du gehst.','Optional with many verbs'],['da(r)- + preposition','Ich bestehe darauf, dass er sich entschuldigt.','Usually needed with prepositional verbs'],['da(r)- + preposition','Es kommt darauf an, ob wir Zeit haben.','Fixed'],['da(r)- + preposition','Er hat sich daran gewöhnt, früh aufzustehen.','Needed']]},
r:['The da-compound takes the preposition of the verb: sich verlassen auf → Ich verlasse mich darauf, dass …','With some verbs the correlate is optional: Ich freue mich (darüber), dass du da bist.'],
e:[['Es kommt darauf an, wie man es formuliert.','It depends on how you phrase it.'],['Wir haben uns darauf geeinigt, das Projekt zu verschieben.','We agreed to postpone the project.']],
q:[{q:'Ich verlasse mich ___, dass du pünktlich bist.',o:['darauf','dafür','daran'],w:'sich verlassen auf → darauf.'},
{q:'Ich habe mich ___ gewöhnt, im Homeoffice zu arbeiten.',o:['daran','darauf','dazu'],w:'sich gewöhnen an → daran.'},
{q:'Which sentence is correct?',o:['Dass er kommt, ist sicher.','Dass er kommt, ist es sicher.','Es dass er kommt, ist sicher.'],w:'The correlate es drops when the clause comes first.'}]});

G.push({id:'c2-bekommen-passive',l:'C2',t:'The recipient passive (bekommen / kriegen)',
s:'Ich bekomme das Paket geliefert.',
x:['The **Rezipientenpassiv** makes the **receiver** (the dative person of the active sentence) the subject. Form: **bekommen / kriegen / erhalten** + past participle.'],
tb:{h:['Active','werden-passive','Recipient passive'],r:[['Man schenkt ihr Blumen.','Ihr werden Blumen geschenkt.','Sie bekommt Blumen geschenkt.'],['Der Arzt verschreibt ihm ein Medikament.','Ihm wird ein Medikament verschrieben.','Er bekommt ein Medikament verschrieben.'],['Man hat mir den Führerschein entzogen.','Mir ist der Führerschein entzogen worden.','Ich habe den Führerschein entzogen bekommen.']]},
r:['kriegen is colloquial, erhalten formal, bekommen neutral.','Only verbs with a dative receiver work: schenken, schicken, liefern, erklären, zeigen, erstatten.'],
e:[['Die Kosten bekommen Sie erstattet.','You will be reimbursed for the costs.'],['Ich habe die Regeln noch einmal erklärt bekommen.','I had the rules explained to me again.']],
q:[{q:'Die Fahrtkosten ___ Sie erstattet.',o:['bekommen','werden','haben'],w:'Recipient passive: the receiver (Sie) is the subject of bekommen.'},
{q:'"Mir wurde das Auto repariert" (recipient passive) =',o:['Ich bekam das Auto repariert.','Ich wurde das Auto repariert.','Ich habe das Auto reparieren.'],w:'bekommen + participle with the receiver as subject.'},
{q:'The most formal verb for this passive is:',o:['erhalten','kriegen','haben'],w:'erhalten is formal, kriegen colloquial.'}]});

G.push({id:'c2-genitive-objects',l:'C2',t:'Verbs and adjectives with the genitive',
s:'gedenken, bedürfen, sich bewusst sein, einer Sache würdig.',
x:['A small group of verbs and adjectives take a **genitive object**. They belong to elevated, legal or literary language and are a mark of C2 style.'],
tb:{h:['Expression','Example','Meaning'],r:[['bedürfen','Das bedarf einer Erklärung.','That requires an explanation.'],['gedenken','Wir gedenken der Opfer.','We commemorate the victims.'],['sich erinnern (elevated)','Er erinnerte sich seiner Jugend.','He remembered his youth.'],['sich enthalten','Sie enthielt sich der Stimme.','She abstained from voting.'],['jemanden einer Sache beschuldigen / anklagen','Man beschuldigt ihn des Betrugs.','He is accused of fraud.'],['sich einer Sache bewusst sein','Ich bin mir des Risikos bewusst.','I am aware of the risk.'],['einer Sache würdig / schuldig / sicher','Er ist sich seines Erfolgs sicher.','He is sure of his success.'],['sich annehmen','Wir nehmen uns des Problems an.','We will take care of the problem.']]},
r:['In everyday German many of these are replaced: sich an etwas erinnern, etwas brauchen.','Fixed expressions: eines Tages, guter Laune sein, meines Wissens, letzten Endes.'],
e:[['Meines Erachtens bedarf der Vertrag einer Überarbeitung.','In my view the contract needs revising.'],['Sie war sich der Tragweite ihrer Entscheidung bewusst.','She was aware of the scope of her decision.']],
q:[{q:'Das bedarf ___ Prüfung.',o:['einer genauen','eine genaue','einer genauer'],w:'bedürfen + genitive: einer genauen Prüfung.'},
{q:'Ich bin mir ___ Verantwortung bewusst.',o:['meiner','meine','meinen'],w:'sich einer Sache bewusst sein + genitive.'},
{q:'"Er wurde des Diebstahls angeklagt" means:',o:['He was charged with theft.','He reported a theft.','He was robbed.'],w:'anklagen + accusative person + genitive charge.'}]});
})(window.GRAMMAR);
