import {
  BUILTIN_SET_11_PHOTOS,
  BUILTIN_SET_12_PHOTOS,
  BUILTIN_SET_13_PHOTOS,
  BUILTIN_SET_14_PHOTOS,
  BUILTIN_SET_15_PHOTOS,
  BUILTIN_SET_16_PHOTOS,
  BUILTIN_SET_17_PHOTOS,
  BUILTIN_SET_18_PHOTOS,
  BUILTIN_SET_19_PHOTOS,
  BUILTIN_SET_20_PHOTOS,
} from '../services/osdVisualEngine';
import { ExamSet } from '../types/exam';

/**
 * Sets 11 to 20 of the ÖSD Zertifikat A1 Sprechen collection (OSD-A1-SP-11 .. OSD-A1-SP-20).
 * Every set uses Set 1's exact A4 paper structure, unique Aufgabe 1 bubble illustrations,
 * 4:3 picture cards, separate student Question Sheets, and bilingual Model Solutions.
 */
export const OSD_EXAM_SETS_11_TO_20: ExamSet[] = [
  {
    serialNumber: 'OSD-A1-SP-11',
    title: 'ÖSD A1 Satz 11: Essen, Bäckerei & Frage im Supermarkt',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Essen & Trinken (6 Themenblasen), Bäckerei/Küche/Markt & Im Supermarkt nachfragen',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction:
          'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 4 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen zu diesen Themen auch Fragen stellen.',
        instructionEn:
          'Situation: Your conversation partner would like to get to know you. Choose 4 topics and say a few sentences about each topic. Your conversation partner can also ask you questions about these topics.',
        promptContent:
          'insgesamt ca. 10 Minuten, max. 25 Punkte\nWählen Sie 4 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Mein Lieblingsessen ist Pasta mit frischen Tomaten.',
          'Zum Frühstück esse ich meistens Brot mit Käse und trinke Kaffee.',
          'Am Abend koche ich oft zu Hause mit meiner Familie.',
          'Ich kaufe frisches Obst und Gemüse gern im Supermarkt ein.',
          'Am Wochenende gehen wir manchmal in ein kleines Restaurant.',
        ],
        usefulPhrasesEn: [
          'My favorite food is pasta with fresh tomatoes.',
          'For breakfast I usually eat bread with cheese and drink coffee.',
          'In the evening I often cook at home with my family.',
          'I like buying fresh fruit and vegetables at the supermarket.',
          'On the weekend we sometimes go to a small restaurant.',
        ],
        images: [
          {
            id: 'set11_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Essen & Kochen)',
            imageUrl: BUILTIN_SET_11_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Lieblingsessen?:\nMein Lieblingsessen ist Gemüsepfanne mit Reis und Hähnchen. Ich mag auch Pizza sehr gern.\n\n• Frühstück?:\nMorgens um sieben Uhr esse ich ein Brötchen mit Marmelade oder Käse und trinke eine Tasse Kaffee.\n\n• Kochen?:\nIch koche fast jeden Abend selbst, weil frisches Essen lecker und gesund ist.\n\n• Getränke?:\nTagsüber trinke ich viel Mineralwasser und am Nachmittag manchmal Tee mit Zitrone.\n\n• Einkaufen?:\nZweimal pro Woche gehe ich nach der Arbeit in den Supermarkt und kaufe Gemüse, Obst und Milch.\n\n• Im Restaurant?:\nAm Samstagabend esse ich manchmal mit Freunden im Restaurant. Dort bestelle ich gern Fisch oder Salat.',
        sampleDialogueOrSpeechEn:
          '• Favorite food?:\nMy favorite food is stir-fried vegetables with rice and chicken. I also like pizza very much.\n\n• Breakfast?:\nAt seven o’clock in the morning I eat a bread roll with jam or cheese and drink a cup of coffee.\n\n• Cooking?:\nI cook by myself almost every evening because fresh food is delicious and healthy.\n\n• Drinks?:\nDuring the day I drink lots of mineral water and in the afternoon sometimes tea with lemon.\n\n• Shopping?:\nTwice a week I go to the supermarket after work and buy vegetables, fruit, and milk.\n\n• At the restaurant?:\nOn Saturday evening I sometimes eat at a restaurant with friends. There I like to order fish or salad.',
        durationMinutes: 3,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Über etwas sprechen (Situationen beschreiben)',
        instruction:
          'Situation: Sie bekommen drei Bilder. Wählen Sie ein Bild aus. Sprechen Sie über das Bild:',
        instructionEn:
          'Situation: You receive three pictures. Choose an image. Talk about the image: 1. What do you see? 2. How many people do you see? 3. Where are these people? 4. What are these people doing?',
        promptContent:
          'insgesamt 25 Punkte\nWählen Sie eines der drei Bilder (1, 2 oder 3) aus und sprechen Sie über das Bild anhand der 4 Leitfragen:',
        bulletPoints: [
          'Was sehen Sie?',
          'Wie viele Personen sehen Sie?',
          'Wo sind diese Personen?',
          'Was machen diese Personen?',
        ],
        usefulPhrases: [
          'Ich sehe eine Bäckerei mit Brot und Brötchen / eine moderne Küche mit Gemüse / Äpfel im Supermarkt.',
          'Auf dem Bild gibt es zwei Personen — eine Verkäuferin und einen Kunden / ein Paar.',
          'Sie sind in einer Bäckerei / zu Hause in der Küche / im Supermarkt.',
          'Die Frau verkauft frisches Brot / das Paar kocht zusammen / sie suchen Äpfel aus.',
        ],
        usefulPhrasesEn: [
          'I see a bakery with bread and rolls / a modern kitchen with vegetables / apples in the supermarket.',
          'In the picture there are two people — a saleswoman and a customer / a couple.',
          'They are in a bakery / at home in the kitchen / in the supermarket.',
          'The woman is selling fresh bread / the couple is cooking together / they are picking out apples.',
        ],
        images: [
          {
            id: 'set11_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_11_PHOTOS.bild1,
          },
          {
            id: 'set11_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_11_PHOTOS.bild2,
          },
          {
            id: 'set11_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_11_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (In der Bäckerei):\n1. Was sehen Sie? Ich sehe eine Holztheke mit frischen Brötchen, Croissants, Brot und eine braune Papiertüte.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links steht eine junge Verkäuferin mit Schürze, rechts steht ein Mann in einer blauen Jacke.\n3. Wo sind diese Personen? Sie sind in einer hellen Bäckerei.\n4. Was machen diese Personen? Der Mann kauft frisches Brot ein und die Bäckerin gibt ihm lächelnd die Papiertüte.\n\nBild 2 (Zusammen kochen in der Küche):\n1. Was sehen Sie? Ich sehe eine helle Küche, einen Herd mit einem Kochtopf, ein Holzbrett und frisches Gemüse wie rote Paprika, Brokkoli und Tomaten.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: einen Mann im grünen Hemd und eine blonde Frau im gestreiften Oberteil.\n3. Wo sind diese Personen? Sie sind zu Hause in der Küche.\n4. Was machen diese Personen? Der Mann schneidet Knoblauch auf dem Brett und die Frau rührt das Essen im Topf um. Sie kochen zusammen.\n\nBild 3 (Im Supermarkt):\n1. Was sehen Sie? Ich sehe rote und gelbe Äpfel in Kisten, einen geflochtenen Einkaufskorb und eine Stofftasche mit Brot und Gemüse.\n2. Wie viele Personen sehen Sie? Ich sehe zwei ältere Personen: eine Frau in einer grünen Strickjacke und einen Mann in einem blauen Pullover.\n3. Wo sind diese Personen? Sie sind in einem Supermarkt in der Obst- und Gemüseabteilung.\n4. Was machen diese Personen? Sie kaufen frisches Obst ein und legen schöne Äpfel in den Korb.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (At the Bakery):\n1. What do you see? I see a wooden counter with fresh rolls, croissants, bread, and a brown paper bag.\n2. How many people do you see? I see two people: on the left is a young female baker wearing an apron, and on the right is a man in a navy jacket.\n3. Where are these people? They are in a bright bakery.\n4. What are these people doing? The man is buying fresh bread and the baker is smiling as she hands him the paper bag.\n\nPicture 2 (Cooking in the Kitchen):\n1. What do you see? I see a bright kitchen, a stove with a cooking pot, a wooden cutting board, and fresh vegetables such as red bell peppers, broccoli, and tomatoes.\n2. How many people do you see? I see two people: a man in a green shirt and a blonde woman in a striped top.\n3. Where are these people? They are at home in the kitchen.\n4. What are these people doing? The man is chopping garlic on the board and the woman is stirring food in the pot. They are cooking together.\n\nPicture 3 (At the Supermarket):\n1. What do you see? I see red and yellow apples in crates, a woven shopping basket, and a tote bag with bread and vegetables.\n2. How many people do you see? I see two older people: a woman in a green cardigan and a man in a blue sweater.\n3. Where are these people? They are in a supermarket in the fruit and vegetable section.\n4. What are these people doing? They are shopping for fresh fruit and picking nice apples for their basket.',
        durationMinutes: 4,
      },
      {
        teilNumber: 3,
        title: 'Aufgabe 3 | Miteinander sprechen (in Alltagssituationen sprechen)',
        instruction:
          'Situation: Sie sind nun in der Situation des gewählten Bildes. Spielen Sie diese Situation mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner.',
        instructionEn:
          'Situation: You are now in the situation of the chosen picture. Act out this situation with your conversation partner.',
        promptContent:
          'insgesamt 25 Punkte\nSpielen Sie diese Situation gemeinsam mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner.',
        bulletPoints: [],
        usefulPhrases: [
          'Entschuldigung, können Sie mir bitte helfen?',
          'Wo finde ich hier Olivenöl / frische Milch / Bio-Tomaten?',
          'Ist dieses Produkt heute im Angebot?',
          'Wie viel kostet ein Paket davon?',
          'Vielen Dank! Wo ist bitte die Kasse?',
        ],
        usefulPhrasesEn: [
          'Excuse me, can you please help me?',
          'Where can I find olive oil / fresh milk / organic tomatoes here?',
          'Is this product on special offer today?',
          'How much does one package of this cost?',
          'Thank you very much! Where is the checkout, please?',
        ],
        images: [
          {
            id: 'set11_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Supermarkt-Beratung)',
            imageUrl: BUILTIN_SET_11_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte die Kundin links mit dem Einkaufskorb sein!\nExaminer: Guten Tag! Kann ich Ihnen im Supermarkt helfen?\nStudent: Guten Tag! Ja, bitte. Ich suche Olivenöl und italienische Nudeln. Wo finde ich die?\nExaminer: Olivenöl und Nudeln finden Sie gleich im Gang Nummer vier auf der rechten Seite.\nStudent: Vielen Dank! Ich habe auch noch eine Frage: Haben Sie heute frische Erdbeeren?\nExaminer: Ja, frische Erdbeeren sind ganz vorn beim Obststand. Eine Schale kostet heute nur 2,50 Euro.\nStudent: Oh, das ist ein gutes Angebot! Ich brauche auch Laktose-freie Milch. Gibt es die im Kühlregal?\nExaminer: Genau, im Kühlregal ganz hinten links neben dem Joghurt.\nStudent: Wunderbar! Wissen Sie, bis wie viel Uhr der Supermarkt heute geöffnet hat?\nExaminer: Wir haben Montag bis Samstag bis 20:00 Uhr geöffnet.\nStudent: Prima, dann habe ich genug Zeit. Und wo ist die Kasse?\nExaminer: Die Kassen sind gleich vorn beim Ausgang.\nStudent: Vielen herzlichen Dank für Ihre Hilfe!\nExaminer: Sehr gerne! Viel Spaß beim Einkaufen!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the customer on the left holding the shopping basket!\nExaminer: Good day! Can I help you in the supermarket?\nStudent: Good day! Yes, please. I am looking for olive oil and Italian pasta. Where can I find them?\nExaminer: You will find olive oil and pasta right in aisle number four on the right-hand side.\nStudent: Thank you! I also have one more question: do you have fresh strawberries today?\nExaminer: Yes, fresh strawberries are right at the front by the fruit stand. One punnet costs only 2.50 euros today.\nStudent: Oh, that is a good offer! I also need lactose-free milk. Is that in the chilled aisle?\nExaminer: Exactly, in the chilled section at the back left next to the yogurt.\nStudent: Wonderful! Do you know until what time the supermarket is open today?\nExaminer: We are open Monday through Saturday until 8:00 PM.\nStudent: Great, then I have enough time. And where is the checkout?\nExaminer: The checkouts are right at the front by the exit.\nStudent: Thank you very much for your help!\nExaminer: You are very welcome! Enjoy your shopping!',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-12',
    title: 'ÖSD A1 Satz 12: Reisen, Verkehrsmittel & An der Hotelrezeption',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Reisen & Verkehr (6 Themenblasen), Fahrkarte/Touristeninfo/Bus & Im Hotel einchecken',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction:
          'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 4 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen zu diesen Themen auch Fragen stellen.',
        instructionEn:
          'Situation: Your conversation partner would like to get to know you. Choose 4 topics and say a few sentences about each topic. Your conversation partner can also ask you questions about these topics.',
        promptContent:
          'insgesamt ca. 10 Minuten, max. 25 Punkte\nWählen Sie 4 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ich fahre in der Stadt meistens mit dem Bus oder der U-Bahn.',
          'Im Sommerurlaub reise ich sehr gern nach Österreich oder Italien.',
          'Für eine Reise nehme ich einen kleinen Koffer und einen Rucksack mit.',
          'Am liebsten reise ich zusammen mit meiner Familie oder Freunden.',
          'Im Hotel wünsche ich mir ein ruhiges Zimmer mit Frühstück.',
        ],
        usefulPhrasesEn: [
          'In the city I usually travel by bus or subway.',
          'During summer vacation I really like traveling to Austria or Italy.',
          'For a trip I take a small suitcase and a backpack.',
          'I prefer traveling together with my family or friends.',
          'At a hotel I prefer a quiet room with breakfast.',
        ],
        images: [
          {
            id: 'set12_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Reisen & Verkehr)',
            imageUrl: BUILTIN_SET_12_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Verkehrsmittel?:\nIm Alltag fahre ich oft mit dem Bus oder mit dem Zug, weil das schnell und bequem ist.\n\n• Urlaubsland?:\nMein Lieblingsurlaubsland ist Österreich, besonders Wien und die Berge in Tirol.\n\n• Reisegepäck?:\nWenn ich reise, nehme ich einen blauen Koffer, meinen Reisepass, Kleidung und eine Kamera mit.\n\n• Mit wem reisen?:\nIch reise am liebsten mit meiner Schwester oder mit guten Freunden, weil wir zusammen viel Spaß haben.\n\n• Sommerurlaub?:\nIm Sommer mache ich zwei Wochen Urlaub am Meer oder an einem schönen See.\n\n• Hotelzimmer?:\nIm Urlaub schlafe ich gern in einem kleinen Hotel mit Balkon und gutem Frühstück.',
        sampleDialogueOrSpeechEn:
          '• Means of transport?:\nIn daily life I often travel by bus or train because it is fast and comfortable.\n\n• Holiday country?:\nMy favorite holiday country is Austria, especially Vienna and the mountains in Tyrol.\n\n• Luggage?:\nWhen I travel, I take a blue suitcase, my passport, clothes, and a camera with me.\n\n• Who to travel with?:\nI like traveling best with my sister or good friends because we have a lot of fun together.\n\n• Summer holiday?:\nIn summer I take a two-week holiday by the sea or at a nice lake.\n\n• Hotel room?:\nOn holiday I like sleeping in a small hotel with a balcony and a good breakfast.',
        durationMinutes: 3,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Über etwas sprechen (Situationen beschreiben)',
        instruction:
          'Situation: Sie bekommen drei Bilder. Wählen Sie ein Bild aus. Sprechen Sie über das Bild:',
        instructionEn:
          'Situation: You receive three pictures. Choose an image. Talk about the image: 1. What do you see? 2. How many people do you see? 3. Where are these people? 4. What are these people doing?',
        promptContent:
          'insgesamt 25 Punkte\nWählen Sie eines der drei Bilder (1, 2 oder 3) aus und sprechen Sie über das Bild anhand der 4 Leitfragen:',
        bulletPoints: [
          'Was sehen Sie?',
          'Wie viele Personen sehen Sie?',
          'Wo sind diese Personen?',
          'Was machen diese Personen?',
        ],
        usefulPhrases: [
          'Ich sehe einen Fahrkartenschalter / eine Touristeninformation mit Stadtplan / eine Bushaltestelle mit Bus.',
          'Auf dem Bild sind ein Bahnmitarbeiter und eine Reisende / drei Personen / zwei wartende Personen.',
          'Sie sind im Bahnhof / in der Stadtinformation / auf der Straße an der Haltestelle.',
          'Sie kauft ein Zugticket / sie fragen nach dem Weg / sie warten auf den gelben Bus.',
        ],
        usefulPhrasesEn: [
          'I see a ticket counter / a tourist information desk with a city map / a bus stop with a bus.',
          'In the picture there are a railway employee and a female traveler / three people / two waiting people.',
          'They are at the train station / in the city tourist office / on the street at the bus stop.',
          'She is buying a train ticket / they are asking for directions / they are waiting for the yellow bus.',
        ],
        images: [
          {
            id: 'set12_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_12_PHOTOS.bild1,
          },
          {
            id: 'set12_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_12_PHOTOS.bild2,
          },
          {
            id: 'set12_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_12_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Am Fahrkartenschalter):\n1. Was sehen Sie? Ich sehe einen Fahrkartenschalter mit Glasscheibe, ein gedrucktes Ticket und einen großen Rucksack.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: einen Bahnbeamten in blauer Uniform und eine junge Frau in einer roten Jacke.\n3. Wo sind diese Personen? Sie sind in einem Bahnhof am Fahrkartenschalter.\n4. Was machen diese Personen? Die Reisende kauft eine Fahrkarte für den Zug und der Mitarbeiter gibt ihr das Ticket.\n\nBild 2 (An der Touristeninformation):\n1. Was sehen Sie? Ich sehe einen Informationsschalter, einen großen Stadtplan, eine Kamera und eine Umhängetasche.\n2. Wie viele Personen sehen Sie? Ich sehe drei Personen: eine Mitarbeiterin hinter dem Schalter sowie eine Frau und einen Mann als Touristen.\n3. Wo sind diese Personen? Sie sind in einer Touristeninformation in der Stadt.\n4. Was machen diese Personen? Die Mitarbeiterin zeigt auf dem Stadtplan den Weg zu Sehenswürdigkeiten und das Paar hört zu.\n\nBild 3 (An der Bushaltestelle):\n1. Was sehen Sie? Ich sehe eine Haltestelle mit einem gelb-grünen „H“-Schild, einem Fahrplan, einem braunen Koffer und einem gelben Bus.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links steht eine Frau im blauen Mantel und rechts ein Mann im roten Pullover.\n3. Wo sind diese Personen? Sie sind auf der Straße an einer Bushaltestelle.\n4. Was machen diese Personen? Sie warten auf den Bus, der gerade auf der Straße ankommt.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (At the Train Ticket Counter):\n1. What do you see? I see a ticket counter with glass partition, a printed train ticket, and a large backpack.\n2. How many people do you see? I see two people: a railway clerk in a navy uniform and a young woman in a red jacket.\n3. Where are these people? They are inside a train station at the ticket counter.\n4. What are these people doing? The traveler is buying a train ticket and the clerk is handing it to her.\n\nPicture 2 (At the Tourist Information Desk):\n1. What do you see? I see an information counter, a large folded city map, a camera, and a shoulder bag.\n2. How many people do you see? I see three people: one female staff member behind the counter and a tourist couple.\n3. Where are these people? They are at a city tourist information office.\n4. What are these people doing? The staff member is pointing to sights on the city map while the couple listens.\n\nPicture 3 (At the Bus Stop):\n1. What do you see? I see a bus shelter with a yellow-green "H" sign, a timetable, a brown suitcase, and a yellow bus.\n2. How many people do you see? I see two people: on the left a woman in a blue coat and on the right a man in a red sweater.\n3. Where are these people? They are on the street at a bus stop.\n4. What are these people doing? They are waiting for the bus that is arriving down the street.',
        durationMinutes: 4,
      },
      {
        teilNumber: 3,
        title: 'Aufgabe 3 | Miteinander sprechen (in Alltagssituationen sprechen)',
        instruction:
          'Situation: Sie sind nun in der Situation des gewählten Bildes. Spielen Sie diese Situation mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner.',
        instructionEn:
          'Situation: You are now in the situation of the chosen picture. Act out this situation with your conversation partner.',
        promptContent:
          'insgesamt 25 Punkte\nSpielen Sie diese Situation gemeinsam mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner.',
        bulletPoints: [],
        usefulPhrases: [
          'Guten Tag! Ich habe ein Einzelzimmer auf meinen Namen reserviert.',
          'Hier ist mein Reisepass.',
          'Ist das Frühstück im Preis inklusive?',
          'Ab wann gibt es morgen Frühstück?',
          'In welchem Stock ist mein Zimmer und wie lautet das WLAN-Passwort?',
        ],
        usefulPhrasesEn: [
          'Good day! I have reserved a single room under my name.',
          'Here is my passport.',
          'Is breakfast included in the price?',
          'From what time is breakfast served tomorrow?',
          'On which floor is my room and what is the Wi-Fi password?',
        ],
        images: [
          {
            id: 'set12_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Hotelrezeption)',
            imageUrl: BUILTIN_SET_12_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte der Gast rechts mit dem blauen Koffer sein!\nExaminer: Guten Tag und herzlich willkommen in unserem Hotel! Wie kann ich Ihnen helfen?\nStudent: Guten Tag! Ich habe ein Einzelzimmer für drei Nächte reserviert.\nExaminer: Sehr gerne! Wie ist Ihr Name und darf ich bitte kurz Ihren Reisepass sehen?\nStudent: Mein Name ist Lukas Weber. Hier ist mein Reisepass, bitte.\nExaminer: Vielen Dank, Herr Weber. Sie haben ein ruhiges Zimmer mit Blick auf den Garten. Möchten Sie auch Frühstück?\nStudent: Ja, gern! Wann gibt es morgens Frühstück und kostet es extra?\nExaminer: Das Frühstücksbuffet ist im Preis inklusive und findet jeden Tag von 7:00 bis 10:00 Uhr im Erdgeschoss statt.\nStudent: Das passt perfekt! Gibt es hier auch kostenloses WLAN im Zimmer?\nExaminer: Ja, natürlich! Das Passwort steht auf dieser kleinen Karte. Hier ist Ihre Zimmerkarte für Zimmer 204 im zweiten Stock.\nStudent: Vielen Dank! Gibt es einen Aufzug für meinen Koffer?\nExaminer: Ja, der Aufzug ist gleich rechts hinter der Treppe. Ich wünsche Ihnen einen schönen Aufenthalt!\nStudent: Danke schön! Bis später!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the guest on the right with the blue suitcase!\nExaminer: Good day and welcome to our hotel! How may I help you?\nStudent: Good day! I booked a single room for three nights.\nExaminer: Certainly! What is your name and may I briefly see your passport, please?\nStudent: My name is Lukas Weber. Here is my passport, please.\nExaminer: Thank you, Mr. Weber. You have a quiet room overlooking the garden. Would you like breakfast as well?\nStudent: Yes, please! When is breakfast served in the morning and does it cost extra?\nExaminer: The breakfast buffet is included in the price and is served every day from 7:00 to 10:00 AM on the ground floor.\nStudent: That suits perfectly! Is there also free Wi-Fi in the room?\nExaminer: Yes, of course! The password is on this small card. Here is your key card for room 204 on the second floor.\nStudent: Thank you! Is there an elevator for my suitcase?\nExaminer: Yes, the elevator is just to the right behind the stairs. Enjoy your stay!\nStudent: Thank you very much! See you later!',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-13',
    title: 'ÖSD A1 Satz 13: Gesundheit, Sport & Termin in der Arztpraxis',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Gesundheit & Fitness (6 Themenblasen), Joggen/Zahnarzt/Apotheke & In der Arztpraxis',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction:
          'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 4 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen zu diesen Themen auch Fragen stellen.',
        instructionEn:
          'Situation: Your conversation partner would like to get to know you. Choose 4 topics and say a few sentences about each topic. Your conversation partner can also ask you questions about these topics.',
        promptContent:
          'insgesamt ca. 10 Minuten, max. 25 Punkte\nWählen Sie 4 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ich treibe zweimal pro Woche Sport — am liebsten jogge ich im Park.',
          'Nachts schlafe ich meistens sieben bis acht Stunden.',
          'Ich versuche, jeden Tag frisches Obst und Gemüse zu essen.',
          'Wenn ich krank bin, gehe ich sofort zum Arzt oder in die Apotheke.',
          'Nach der Arbeit gehe ich gern an der frischen Luft spazieren.',
        ],
        usefulPhrasesEn: [
          'I do sports twice a week — I like jogging in the park best.',
          'At night I usually sleep seven to eight hours.',
          'I try to eat fresh fruit and vegetables every day.',
          'When I am sick, I go straight to the doctor or the pharmacy.',
          'After work I like going for a walk in the fresh air.',
        ],
        images: [
          {
            id: 'set13_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Gesundheit & Sport)',
            imageUrl: BUILTIN_SET_13_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Sport treiben?:\nIch mache dreimal pro Woche Sport. Am Dienstag und Donnerstag gehe ich im Park joggen.\n\n• Schlafen?:\nUnter der Woche gehe ich um 22:30 Uhr ins Bett und schlafe ungefähr acht Stunden.\n\n• Gesund essen?:\nGesundes Essen ist mir wichtig: ich esse gern Salat, Suppe, Fisch und viel frisches Obst.\n\n• Spazieren gehen?:\nJeden Abend nach dem Abendessen mache ich noch einen kurzen Spaziergang um den Block.\n\n• Arztbesuch?:\nZum Glück bin ich selten krank, aber einmal im Jahr gehe ich zur Kontrolle zum Zahnarzt.\n\n• Entspannen?:\nAm Wochenende entspanne ich zu Hause bei ruhiger Musik, Tee und einem guten Buch.',
        sampleDialogueOrSpeechEn:
          '• Doing sports?:\nI do sports three times a week. On Tuesday and Thursday I go jogging in the park.\n\n• Sleeping?:\nDuring the week I go to bed at 10:30 PM and sleep about eight hours.\n\n• Eating healthily?:\nHealthy food is important to me: I like eating salad, soup, fish, and lots of fresh fruit.\n\n• Going for a walk?:\nEvery evening after dinner I take a short walk around the block.\n\n• Visiting the doctor?:\nLuckily I am rarely sick, but once a year I go to the dentist for a check-up.\n\n• Relaxing?:\nOn weekends I relax at home with calm music, tea, and a good book.',
        durationMinutes: 3,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Über etwas sprechen (Situationen beschreiben)',
        instruction:
          'Situation: Sie bekommen drei Bilder. Wählen Sie ein Bild aus. Sprechen Sie über das Bild:',
        instructionEn:
          'Situation: You receive three pictures. Choose an image. Talk about the image: 1. What do you see? 2. How many people do you see? 3. Where are these people? 4. What are these people doing?',
        promptContent:
          'insgesamt 25 Punkte\nWählen Sie eines der drei Bilder (1, 2 oder 3) aus und sprechen Sie über das Bild anhand der 4 Leitfragen:',
        bulletPoints: [
          'Was sehen Sie?',
          'Wie viele Personen sehen Sie?',
          'Wo sind diese Personen?',
          'Was machen diese Personen?',
        ],
        usefulPhrases: [
          'Ich sehe Bäume und Sportler mit Wasserflaschen / eine Zahnarzt-Rezeption / Medikamentenregale in der Apotheke.',
          'Auf dem Bild gibt es drei Freunde / zwei Personen (Arzthelferin und Patient / Apothekerin und Kundin).',
          'Sie sind im Park / in einer Zahnarztpraxis / in der Apotheke.',
          'Sie machen eine Trinkpause beim Joggen / sie vereinbaren einen Termin / die Kundin kauft Medizin.',
        ],
        usefulPhrasesEn: [
          'I see trees and joggers with water bottles / a dentist reception desk / medicine shelves in the pharmacy.',
          'In the picture there are three friends / two people (receptionist and patient / pharmacist and customer).',
          'They are in the park / in a dental clinic / in the pharmacy.',
          'They are taking a water break while jogging / scheduling an appointment / the customer is buying medicine.',
        ],
        images: [
          {
            id: 'set13_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_13_PHOTOS.bild1,
          },
          {
            id: 'set13_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_13_PHOTOS.bild2,
          },
          {
            id: 'set13_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_13_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Sport und Joggen im Park):\n1. Was sehen Sie? Ich sehe grüne Bäume, einen Parkweg und drei Wasserflaschen.\n2. Wie viele Personen sehen Sie? Ich sehe drei junge Personen in Sportkleidung: zwei Frauen und einen Mann.\n3. Wo sind diese Personen? Sie sind draußen in einem sonnigen Park.\n4. Was machen diese Personen? Sie waren gerade joggen, machen jetzt eine kurze Pause, lächeln und trinken Wasser.\n\nBild 2 (In der Zahnarztpraxis):\n1. Was sehen Sie? Ich sehe eine weiße Rezeption, einen Computer, eine Zimmerpflanze, ein Bild mit einem Zahn und einen gelben Terminzettel.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: eine Mitarbeiterin mit Brille in blauer Kleidung und einen Mann im grünen Pullover.\n3. Wo sind diese Personen? Sie sind am Empfang einer Zahnarztpraxis.\n4. Was machen diese Personen? Der Patient spricht mit der Mitarbeiterin und macht einen neuen Zahnarzttermin.\n\nBild 3 (In der Apotheke):\n1. Was sehen Sie? Ich sehe helle Holzregale voller Medikamente, eine Theke und eine Packung Tabletten.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Frauen: links eine Kundin im beigen Pullover, rechts eine Apothekerin im weißen Kittel.\n3. Wo sind diese Personen? Sie sind in einer Apotheke.\n4. Was machen diese Personen? Die Apothekerin erklärt der Kundin genau, wie sie das Medikament einnehmen muss.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (Jogging in the Park):\n1. What do you see? I see green trees, a park path, and three water bottles.\n2. How many people do you see? I see three young people in sportswear: two women and one man.\n3. Where are these people? They are outdoors in a sunny park.\n4. What are these people doing? They have just been jogging, are taking a short break, smiling, and drinking water.\n\nPicture 2 (At the Dentist Office):\n1. What do you see? I see a white reception desk, a computer monitor, a houseplant, a poster of a tooth, and a yellow appointment slip.\n2. How many people do you see? I see two people: a female receptionist with glasses in a blue top and a male patient in a green sweater.\n3. Where are these people? They are at the reception desk of a dental clinic.\n4. What are these people doing? The patient is speaking with the receptionist and booking a dentist appointment.\n\nPicture 3 (At the Pharmacy):\n1. What do you see? I see bright wooden shelves filled with medicines, a counter, and a box of tablets.\n2. How many people do you see? I see two women: on the left a customer in a beige sweater and on the right a pharmacist in a white lab coat.\n3. Where are these people? They are inside a pharmacy.\n4. What are these people doing? The pharmacist is explaining carefully to the customer how to take the medicine.',
        durationMinutes: 4,
      },
      {
        teilNumber: 3,
        title: 'Aufgabe 3 | Miteinander sprechen (in Alltagssituationen sprechen)',
        instruction:
          'Situation: Sie sind nun in der Situation des gewählten Bildes. Spielen Sie diese Situation mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner.',
        instructionEn:
          'Situation: You are now in the situation of the chosen picture. Act out this situation with your conversation partner.',
        promptContent:
          'insgesamt 25 Punkte\nSpielen Sie diese Situation gemeinsam mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner.',
        bulletPoints: [],
        usefulPhrases: [
          'Guten Tag! Ich habe seit gestern Fieber und starke Halsschmerzen.',
          'Kann ich bitte heute noch einen Termin bekommen?',
          'Hier ist meine Versichertenkarte.',
          'Wann soll ich zur Untersuchung wiederkommen?',
          'Kann ich eine Krankmeldung für meinen Arbeitgeber bekommen?',
        ],
        usefulPhrasesEn: [
          'Good day! I have had a fever and a bad sore throat since yesterday.',
          'Can I please get an appointment today?',
          'Here is my health insurance card.',
          'When should I come back for the check-up?',
          'Can I get a sick note for my employer?',
        ],
        images: [
          {
            id: 'set13_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Arztpraxis)',
            imageUrl: BUILTIN_SET_13_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte der junge Mann rechts in der Arztpraxis sein!\nExaminer: Guten Tag! Was führt Sie heute in meine Praxis?\nStudent: Guten Tag, Frau Doktor! Ich fühle mich seit gestern nicht gut. Ich habe Halsschmerzen und leichtes Fieber.\nExaminer: Das tut mir leid. Haben Sie auch Husten oder Kopfschmerzen?\nStudent: Ja, ein bisschen Husten am Morgen und ich bin sehr müde.\nExaminer: Verstehe. Ich untersuche jetzt kurz Ihren Hals und höre Ihre Lunge ab. Sagen Sie bitte „Aaa“.\nStudent: Aaa ... Ist es sehr schlimm?\nExaminer: Nein, keine Sorge, es ist nur eine leichte Erkältung. Sie brauchen viel Ruhe und warmen Tee.\nStudent: Muss ich Antibiotika nehmen oder reicht Tee?\nExaminer: Sie brauchen kein Antibiotikum. Ich schreibe Ihnen ein Rezept für Halstabletten auf.\nStudent: Vielen Dank! Darf ich diese Woche arbeiten gehen?\nExaminer: Ich schreibe Sie bis Freitag krank, damit Sie sich richtig ausruhen können.\nStudent: Danke schön! Hier ist mein Terminzettel. Soll ich am Montag zur Kontrolle wiederkommen?\nExaminer: Ja, kommen Sie gern am Montag um 9:30 Uhr wieder vorbei. Gute Besserung!\nStudent: Vielen herzlichen Dank, Frau Doktor! Auf Wiedersehen!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the young man on the right at the doctor’s office!\nExaminer: Good day! What brings you to my clinic today?\nStudent: Good day, Doctor! I have not been feeling well since yesterday. I have a sore throat and a mild fever.\nExaminer: I am sorry to hear that. Do you also have a cough or a headache?\nStudent: Yes, a bit of a cough in the morning and I feel very tired.\nExaminer: I see. I will check your throat and listen to your lungs now. Please say "Ahh".\nStudent: Ahh ... Is it very serious?\nExaminer: No, do not worry, it is just a mild cold. You need plenty of rest and warm tea.\nStudent: Do I need to take antibiotics or is tea enough?\nExaminer: You do not need antibiotics. I will write you a prescription for throat lozenges.\nStudent: Thank you! Can I go to work this week?\nExaminer: I will give you a sick note until Friday so you can rest properly.\nStudent: Thank you very much! Here is my appointment slip. Should I come back on Monday for a check-up?\nExaminer: Yes, please come back on Monday at 9:30 AM. Get well soon!\nStudent: Thank you very much, Doctor! Goodbye!',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-14',
    title: 'ÖSD A1 Satz 14: Wohnen, Haushalt & Ein Sofa im Möbelhaus kaufen',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Wohnen & Nachbarn (6 Themenblasen), Einrichtung/Hausmeister/Hund & Im Möbelhaus',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction:
          'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 4 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen zu diesen Themen auch Fragen stellen.',
        instructionEn:
          'Situation: Your conversation partner would like to get to know you. Choose 4 topics and say a few sentences about each topic. Your conversation partner can also ask you questions about these topics.',
        promptContent:
          'insgesamt ca. 10 Minuten, max. 25 Punkte\nWählen Sie 4 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ich wohne in einer kleinen, hellen Zweizimmerwohnung mit Balkon.',
          'Mein Zimmer hat ein großes Fenster, einen Schreibtisch und ein Bücherregal.',
          'Meine Nachbarn im Haus sind sehr freundlich und ruhig.',
          'Die Miete ist leider ein bisschen hoch, aber die Lage ist zentral.',
          'Am Samstag räume ich die Wohnung auf und putze die Küche.',
        ],
        usefulPhrasesEn: [
          'I live in a small, bright two-room apartment with a balcony.',
          'My room has a large window, a desk, and a bookshelf.',
          'My neighbors in the building are very friendly and quiet.',
          'Unfortunately the rent is a bit high, but the location is central.',
          'On Saturday I tidy up the apartment and clean the kitchen.',
        ],
        images: [
          {
            id: 'set14_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Wohnen & Alltag)',
            imageUrl: BUILTIN_SET_14_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Wohnung / Haus?:\nIch wohne seit zwei Jahren in einer hellen Wohnung im dritten Stock. Es gibt ein Wohnzimmer, ein Schlafzimmer, eine Küche und ein Bad.\n\n• Mein Zimmer?:\nMein Lieblingszimmer ist das Wohnzimmer, weil dort die Sonne scheint und mein bequemes Sofa steht.\n\n• Möbel?:\nIch mag moderne Möbel aus hellem Holz. In meinem Zimmer stehen ein Bett, ein Kleiderschrank und ein Schreibtisch.\n\n• Nachbarn?:\nMeine Nachbarn nebenan sind ein nettes älteres Ehepaar. Wir grüßen uns jeden Morgen im Treppenhaus.\n\n• Miete?:\nDie Miete kostet 650 Euro warm pro Monat, inklusive Heizung und Wasser.\n\n• Hausarbeit?:\nAm Wochenende putze ich das Bad, sauge den Teppich und gieße meine Blumen auf dem Balkon.',
        sampleDialogueOrSpeechEn:
          '• Apartment / house?:\nI have lived for two years in a bright apartment on the third floor. There is a living room, bedroom, kitchen, and bathroom.\n\n• My room?:\nMy favorite room is the living room because the sun shines in there and my comfortable sofa stands there.\n\n• Furniture?:\nI like modern furniture made of light wood. In my room there is a bed, a wardrobe, and a desk.\n\n• Neighbors?:\nMy neighbors next door are a nice older couple. We greet each other every morning in the stairwell.\n\n• Rent?:\nThe rent costs 650 euros per month with utilities, including heating and water.\n\n• Housework?:\nOn weekends I clean the bathroom, vacuum the rug, and water my flowers on the balcony.',
        durationMinutes: 3,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Über etwas sprechen (Situationen beschreiben)',
        instruction:
          'Situation: Sie bekommen drei Bilder. Wählen Sie ein Bild aus. Sprechen Sie über das Bild:',
        instructionEn:
          'Situation: You receive three pictures. Choose an image. Talk about the image: 1. What do you see? 2. How many people do you see? 3. Where are these people? 4. What are these people doing?',
        promptContent:
          'insgesamt 25 Punkte\nWählen Sie eines der drei Bilder (1, 2 oder 3) aus und sprechen Sie über das Bild anhand der 4 Leitfragen:',
        bulletPoints: [
          'Was sehen Sie?',
          'Wie viele Personen sehen Sie?',
          'Wo sind diese Personen?',
          'Was machen diese Personen?',
        ],
        usefulPhrases: [
          'Ich sehe Umzugskartons, ein Regal und einen blauen Teppich / eine Tür und einen roten Werkzeugkoffer / einen Hund an der roten Leine.',
          'Auf dem Bild sehe ich zwei Freunde / den Hausmeister und eine Mieterin / zwei Personen im Park.',
          'Sie sind in einer neuen Wohnung / im Hausflur / draußen auf einem Parkweg.',
          'Sie richten das Wohnzimmer ein / sprechen über eine Reparatur / gehen mit dem Hund spazieren.',
        ],
        usefulPhrasesEn: [
          'I see moving boxes, a shelf, and a blue rug / a door and a red toolbox / a dog on a red leash.',
          'In the picture I see two friends / the caretaker and a tenant / two people in the park.',
          'They are in a new apartment / in the hallway / outside on a park path.',
          'They are furnishing the living room / talking about a repair / walking the dog.',
        ],
        images: [
          {
            id: 'set14_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_14_PHOTOS.bild1,
          },
          {
            id: 'set14_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_14_PHOTOS.bild2,
          },
          {
            id: 'set14_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_14_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Wohnzimmer einrichten):\n1. Was sehen Sie? Ich sehe ein helles Zimmer mit einem Fenster, einem Holzregal, braunen Kartons, einer grünen Pflanze und einem blauen Teppich.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links eine Frau im roten Pullover und rechts einen Mann im grünen Pullover.\n3. Wo sind diese Personen? Sie sind zu Hause in einer neuen Wohnung.\n4. Was machen diese Personen? Sie packen die Umzugskartons aus, tragen ein gelbes Kissen und richten das Wohnzimmer schön ein.\n\nBild 2 (Hausmeister & Reparatur):\n1. Was sehen Sie? Ich sehe eine braune Wohnungstür, eine weiße Heizung an der Wand und einen roten Werkzeugkoffer auf dem Boden.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links einen Hausmeister in blauer Arbeitskleidung und rechts eine Mieterin im gelben Pullover.\n3. Wo sind diese Personen? Sie stehen im Hausflur vor der Wohnungstür.\n4. Was machen diese Personen? Die Mieterin zeigt dem Hausmeister die Heizung, weil sie vielleicht kaputt ist, und er will sie reparieren.\n\nBild 3 (Mit dem Hund spazieren gehen):\n1. Was sehen Sie? Ich sehe einen Parkweg, einen großen Baum, eine Holzbank, eine Zeitung und einen braunen Hund an einer roten Leine.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links geht eine junge Frau im gelben Pullover und rechts sitzt ein älterer Mann mit weißen Haaren auf der Bank.\n3. Wo sind diese Personen? Sie sind draußen in einem grünen Park.\n4. Was machen diese Personen? Die Frau geht mit ihrem Hund spazieren und der Mann liest auf der Parkbank Zeitung.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (Furnishing the Living Room):\n1. What do you see? I see a bright room with a window, a wooden shelf, brown moving boxes, a green potted plant, and a blue rug.\n2. How many people do you see? I see two people: on the left a woman in a red sweater and on the right a man in a green sweater.\n3. Where are these people? They are inside a new apartment.\n4. What are these people doing? They are unpacking boxes, carrying a yellow cushion, and furnishing their living room.\n\nPicture 2 (Janitor & Repair):\n1. What do you see? I see a brown apartment door, a white radiator on the wall, and a red toolbox on the floor.\n2. How many people do you see? I see two people: on the left a janitor in blue workwear and on the right a female tenant in a yellow sweater.\n3. Where are these people? They are in an apartment hallway near the front door.\n4. What are these people doing? The tenant is showing the radiator to the janitor because it needs repair, and he has brought his tools.\n\nPicture 3 (Walking the Dog):\n1. What do you see? I see a park path, a large tree, a wooden bench, a newspaper, and a brown dog on a red leash.\n2. How many people do you see? I see two people: on the left a young woman in a yellow sweater and on the right an older white-haired man sitting on the bench.\n3. Where are these people? They are outdoors in a green park.\n4. What are these people doing? The woman is walking her dog and the man is sitting on the bench reading a newspaper.',
        durationMinutes: 4,
      },
      {
        teilNumber: 3,
        title: 'Aufgabe 3 | Miteinander sprechen (in Alltagssituationen sprechen)',
        instruction:
          'Situation: Sie sind nun in der Situation des gewählten Bildes. Spielen Sie diese Situation mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner.',
        instructionEn:
          'Situation: You are now in the situation of the chosen picture. Act out this situation with your conversation partner.',
        promptContent:
          'insgesamt 25 Punkte\nSpielen Sie diese Situation gemeinsam mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner.',
        bulletPoints: [],
        usefulPhrases: [
          'Guten Tag! Wir suchen ein großes, bequemes Sofa für unser Wohnzimmer.',
          'Wie breit ist dieses graue Sofa?',
          'Haben Sie das Modell auch in anderen Farben?',
          'Wie viel kostet das Sofa mit Lieferung nach Hause?',
          'Wann können Sie das Sofa liefern?',
        ],
        usefulPhrasesEn: [
          'Good day! We are looking for a large, comfortable sofa for our living room.',
          'How wide is this gray sofa?',
          'Do you also have this model in other colors?',
          'How much does the sofa cost with home delivery?',
          'When can you deliver the sofa?',
        ],
        images: [
          {
            id: 'set14_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Im Möbelhaus)',
            imageUrl: BUILTIN_SET_14_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte eine der beiden Personen auf dem Sofa sein!\nExaminer: Guten Tag! Willkommen im Möbelhaus. Gefällt Ihnen dieses graue Sofa?\nStudent: Guten Tag! Ja, das Sofa ist sehr bequem! Aber wir haben ein paar Fragen dazu.\nExaminer: Sehr gerne! Was möchten Sie wissen?\nStudent: Wie lang und wie breit ist dieses Sofa? Unser Wohnzimmer ist nicht riesig.\nExaminer: Es ist 2 Meter 20 breit und 90 Zentimeter tief. Wir haben es auch in Blau und Beige.\nStudent: Grau mit den bunten Kissen gefällt uns sehr gut. Wie viel kostet es?\nExaminer: Das Sofa kostet 790 Euro. Die zwei Kissen bekommen Sie kostenlos dazu.\nStudent: Super! Können Sie das Sofa auch zu uns nach Hause liefern?\nExaminer: Ja, natürlich! Die Lieferung kostet 45 Euro extra.\nStudent: Wann können Sie frühestens liefern?\nExaminer: Schon am nächsten Freitagvormittag zwischen 9:00 und 12:00 Uhr.\nStudent: Das passt perfekt! Wir möchten das Sofa in Grau bitte kaufen.\nExaminer: Wunderbar! Kommen Sie bitte mit mir an die Kasse, dort machen wir den Kaufvertrag fertig.\nStudent: Vielen Dank für die freundliche Beratung! Auf Wiedersehen!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be one of the two customers sitting on the sofa!\nExaminer: Good day! Welcome to the furniture store. Do you like this gray sofa?\nStudent: Good day! Yes, the sofa is very comfortable! But we have a few questions about it.\nExaminer: With pleasure! What would you like to know?\nStudent: How long and how wide is this sofa? Our living room is not huge.\nExaminer: It is 2.20 meters wide and 90 centimeters deep. We also have it in blue and beige.\nStudent: We like gray with the colorful cushions very much. How much does it cost?\nExaminer: The sofa costs 790 euros. You get the two cushions included for free.\nStudent: Great! Can you also deliver the sofa to our home?\nExaminer: Yes, of course! Delivery costs 45 euros extra.\nStudent: When is the earliest you can deliver it?\nExaminer: As soon as next Friday morning between 9:00 AM and 12:00 PM.\nStudent: That works perfectly! We would like to buy the sofa in gray, please.\nExaminer: Wonderful! Please come with me to the checkout counter, where we will complete the purchase order.\nStudent: Thank you very much for the helpful advice! Goodbye!',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-15',
    title: 'ÖSD A1 Satz 15: Stadt, Kultur & Am Bankschalter',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Stadt & Service (6 Themenblasen), Kiosk/Museum/Buchhandlung & Am Bankschalter',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction:
          'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 4 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen zu diesen Themen auch Fragen stellen.',
        instructionEn:
          'Situation: Your conversation partner would like to get to know you. Choose 4 topics and say a few sentences about each topic. Your conversation partner can also ask you questions about these topics.',
        promptContent:
          'insgesamt ca. 10 Minuten, max. 25 Punkte\nWählen Sie 4 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ich wohne in einer schönen Stadt mit vielen Parks und Geschäften.',
          'Mein Lieblingsort in der Stadt ist das alte Rathaus / der Stadtpark.',
          'Ich gehe am Sonntag manchmal ins Museum oder in die Buchhandlung.',
          'Geld hebe ich meistens am Geldautomaten vor meiner Bank ab.',
          'Die Geschäfte sind bei uns von Montag bis Samstag geöffnet.',
        ],
        usefulPhrasesEn: [
          'I live in a beautiful city with many parks and shops.',
          'My favorite place in the city is the old town hall / the city park.',
          'On Sunday I sometimes go to the museum or the bookstore.',
          'I usually withdraw cash at the ATM in front of my bank.',
          'Here, shops are open from Monday to Saturday.',
        ],
        images: [
          {
            id: 'set15_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Stadt & Service)',
            imageUrl: BUILTIN_SET_15_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Meine Stadt?:\nIch wohne in einer mittelgroßen Stadt. Hier gibt es viele Geschäfte, Schulen, Parks und ein Theater.\n\n• Lieblingsort?:\nMein Lieblingsort ist der Park am Fluss, weil es dort ruhig und grün ist.\n\n• Geld & Bank?:\nIch habe ein Konto bei einer Bank im Zentrum. Meistens bezahle ich im Supermarkt mit Karte.\n\n• Kultur & Museum?:\nEinmal im Monat besuche ich am Sonntag eine Ausstellung oder ein Museum mit meiner Freundin.\n\n• Öffnungszeiten?:\nDie Banken und Geschäfte öffnen meistens um neun Uhr morgens. Am Sonntag sind fast alle Geschäfte geschlossen.\n\n• Weg beschreiben?:\nVom Bahnhof zu meiner Wohnung geht man einfach fünf Minuten geradeaus und dann links über die Brücke.',
        sampleDialogueOrSpeechEn:
          '• My city?:\nI live in a medium-sized city. Here there are many shops, schools, parks, and a theater.\n\n• Favorite place?:\nMy favorite place is the park by the river because it is quiet and green there.\n\n• Money & bank?:\nI have an account at a bank in the city center. Usually I pay by card at the supermarket.\n\n• Culture & museum?:\nOnce a month on Sunday I visit an exhibition or a museum with my friend.\n\n• Opening hours?:\nBanks and shops mostly open at nine o’clock in the morning. On Sundays almost all shops are closed.\n\n• Giving directions?:\nFrom the train station to my apartment you simply walk straight ahead for five minutes and then left across the bridge.',
        durationMinutes: 3,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Über etwas sprechen (Situationen beschreiben)',
        instruction:
          'Situation: Sie bekommen drei Bilder. Wählen Sie ein Bild aus. Sprechen Sie über das Bild:',
        instructionEn:
          'Situation: You receive three pictures. Choose an image. Talk about the image: 1. What do you see? 2. How many people do you see? 3. Where are these people? 4. What are these people doing?',
        promptContent:
          'insgesamt 25 Punkte\nWählen Sie eines der drei Bilder (1, 2 oder 3) aus und sprechen Sie über das Bild anhand der 4 Leitfragen:',
        bulletPoints: [
          'Was sehen Sie?',
          'Wie viele Personen sehen Sie?',
          'Wo sind diese Personen?',
          'Was machen diese Personen?',
        ],
        usefulPhrases: [
          'Ich sehe einen Kiosk mit Zeitungen und Getränken / zwei Gemälde im Museum / bunte Bücher im Regal.',
          'Auf dem Bild sind zwei Personen — Verkäufer und Kunde / zwei Museumsbesucher / ein älterer Mann und eine Buchhändlerin.',
          'Sie sind draußen am Kiosk / im Museum / in einer Buchhandlung.',
          'Er kauft eine Zeitung / sie schauen Bilder an / sie suchen ein interessantes Buch.',
        ],
        usefulPhrasesEn: [
          'I see a kiosk with newspapers and drinks / two paintings in the museum / colorful books on the shelf.',
          'In the picture there are two people — seller and customer / two museum visitors / an older man and a bookseller.',
          'They are outside at the kiosk / in the museum / in a bookstore.',
          'He is buying a newspaper / they are looking at paintings / they are looking for an interesting book.',
        ],
        images: [
          {
            id: 'set15_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_15_PHOTOS.bild1,
          },
          {
            id: 'set15_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_15_PHOTOS.bild2,
          },
          {
            id: 'set15_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_15_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Am Kiosk):\n1. Was sehen Sie? Ich sehe einen Straßenkiosk mit einem roten Schild „KIOSK & ZEITUNGEN“, Zeitschriften, einer Zeitung und einer Flasche Wasser.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: im Kiosk steht ein Verkäufer im grünen Hemd und rechts ein Kunde in einer orangen Jacke.\n3. Wo sind diese Personen? Sie sind draußen auf dem Gehweg vor einem Kiosk.\n4. Was machen diese Personen? Der Mann kauft eine Tageszeitung und eine Flasche Mineralwasser.\n\nBild 2 (Im Museum):\n1. Was sehen Sie? Ich sehe zwei große Gemälde in braunen Rahmen an der Wand und eine weiße Skulptur auf einem grauen Sockel.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links eine Frau im lila Pullover und rechts einen Mann im grünen Pullover mit einem Führer.\n3. Wo sind diese Personen? Sie sind in einem hellen Kunstmuseum.\n4. Was machen diese Personen? Sie betrachten gemeinsam die Kunstwerke und sprechen über die Bilder.\n\nBild 3 (In der Buchhandlung):\n1. Was sehen Sie? Ich sehe ein großes braunes Bücherregal mit vielen bunten Büchern und ein blaues Buch.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links einen älteren Mann mit Brille und grauen Haaren, rechts eine junge Frau im grünen Pullover.\n3. Wo sind diese Personen? Sie sind in einer Buchhandlung.\n4. Was machen diese Personen? Sie schauen sich ein blaues Buch an; die Frau berät den Mann beim Bücherkauf.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (At the Kiosk):\n1. What do you see? I see a street kiosk with a red "KIOSK & ZEITUNGEN" sign, magazines, a newspaper, and a bottle of water.\n2. How many people do you see? I see two people: inside the kiosk stands a vendor in a teal shirt and on the right stands a customer in an orange jacket.\n3. Where are these people? They are outdoors on the sidewalk in front of a kiosk.\n4. What are these people doing? The man is buying a daily newspaper and a bottle of mineral water.\n\nPicture 2 (At the Museum):\n1. What do you see? I see two large framed paintings on the wall and a white sculpture on a gray pedestal.\n2. How many people do you see? I see two people: on the left a woman in a purple sweater and on the right a man in a teal sweater holding a white guide.\n3. Where are these people? They are inside a bright art museum.\n4. What are these people doing? They are admiring the artworks together and talking about the paintings.\n\nPicture 3 (At the Bookstore):\n1. What do you see? I see a large wooden bookcase filled with colorful books and a blue book.\n2. How many people do you see? I see two people: on the left an older man with glasses and gray hair, and on the right a young woman in a green sweater.\n3. Where are these people? They are inside a bookstore.\n4. What are these people doing? They are looking at a blue book; the woman is helping the man choose a book.',
        durationMinutes: 4,
      },
      {
        teilNumber: 3,
        title: 'Aufgabe 3 | Miteinander sprechen (in Alltagssituationen sprechen)',
        instruction:
          'Situation: Sie sind nun in der Situation des gewählten Bildes. Spielen Sie diese Situation mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner.',
        instructionEn:
          'Situation: You are now in the situation of the chosen picture. Act out this situation with your conversation partner.',
        promptContent:
          'insgesamt 25 Punkte\nSpielen Sie diese Situation gemeinsam mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner.',
        bulletPoints: [],
        usefulPhrases: [
          'Guten Tag! Ich möchte gern ein Bankkonto eröffnen.',
          'Welche Dokumente brauche ich dafür?',
          'Hier sind mein Reisepass und meine Meldebestätigung.',
          'Kostet das Girokonto pro Monat eine Gebühr?',
          'Wann bekomme ich meine neue Bankkarte und die PIN?',
        ],
        usefulPhrasesEn: [
          'Good day! I would like to open a bank account.',
          'Which documents do I need for that?',
          'Here are my passport and my registration certificate.',
          'Does the checking account have a monthly fee?',
          'When will I receive my new bank card and PIN?',
        ],
        images: [
          {
            id: 'set15_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Am Bankschalter)',
            imageUrl: BUILTIN_SET_15_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte die Kundin rechts am Bankschalter sein!\nExaminer: Guten Tag! Willkommen in unserer Bankfiliale. Was kann ich heute für Sie tun?\nStudent: Guten Tag! Ich bin neu hier in der Stadt und möchte gern ein Girokonto eröffnen.\nExaminer: Sehr gerne! Haben Sie Ihren Reisepass und Ihre Meldebestätigung dabei?\nStudent: Ja, natürlich! Hier sind mein Reisepass und das Formular vom Einwohnermeldeamt.\nExaminer: Perfekt, das sieht alles vollständig aus. Haben Sie auch schon eine Arbeitsstelle oder studieren Sie?\nStudent: Ich arbeite seit Montag in einer Bäckerei im Zentrum.\nExaminer: Herzlichen Glückwunsch! Für Berufstätige kostet unser Konto nur drei Euro im Monat. Abheben am Automaten ist kostenlos.\nStudent: Das klingt sehr gut! Bekomme ich auch eine Bankkarte und Online-Banking?\nExaminer: Ja, selbstverständlich. Ihre Bankkarte kommt in fünf Werktagen per Post direkt nach Hause.\nStudent: Vielen Dank! Kann ich hier heute gleich auch 100 Euro in kleinen Scheinen wechseln?\nExaminer: Ja, sehr gern! Hier sind fünf Zwanzig-Euro-Scheine. Bitte unterschreiben Sie noch hier unten.\nStudent: Erledigt! Vielen herzlichen Dank und einen schönen Tag noch!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the customer on the right at the bank counter!\nExaminer: Good day! Welcome to our bank branch. What can I do for you today?\nStudent: Good day! I am new here in the city and would like to open a checking account.\nExaminer: With pleasure! Do you have your passport and registration certificate with you?\nStudent: Yes, of course! Here are my passport and the form from the registration office.\nExaminer: Perfect, everything looks complete. Do you already have a job or are you studying?\nStudent: I started working on Monday in a bakery in the city center.\nExaminer: Congratulations! For employees our account costs only three euros per month. ATM withdrawals are free.\nStudent: That sounds very good! Do I also get a bank card and online banking?\nExaminer: Yes, of course. Your bank card will arrive directly at home by mail in five working days.\nStudent: Thank you! Could I also change 100 euros into smaller bills right here today?\nExaminer: Yes, gladly! Here are five twenty-euro bills. Please also sign at the bottom here.\nStudent: Done! Thank you very much and have a nice day!',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-16',
    title: 'ÖSD A1 Satz 16: Hobbys, Musik & An der Schwimmbadkasse',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Freizeit & Hobbys (6 Themenblasen), Radtour/Konzert/Fitnessstudio & Im Schwimmbad',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction:
          'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 4 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen zu diesen Themen auch Fragen stellen.',
        instructionEn:
          'Situation: Your conversation partner would like to get to know you. Choose 4 topics and say a few sentences about each topic. Your conversation partner can also ask you questions about these topics.',
        promptContent:
          'insgesamt ca. 10 Minuten, max. 25 Punkte\nWählen Sie 4 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Mein liebstes Hobby ist Fahrrad fahren und Fotografieren in der Natur.',
          'Jeden Morgen auf dem Weg zur Arbeit höre ich Musik.',
          'Im Sommer gehe ich oft ins Schwimmbad oder an den See.',
          'Am Abend sehe ich gern einen guten Film oder lese ein Buch.',
          'Am Wochenende mache ich gern eine kleine Fahrradtour.',
        ],
        usefulPhrasesEn: [
          'My favorite hobby is cycling and taking photos in nature.',
          'Every morning on my way to work I listen to music.',
          'In summer I often go to the swimming pool or to the lake.',
          'In the evening I like watching a good movie or reading a book.',
          'On the weekend I like going on a short bike tour.',
        ],
        images: [
          {
            id: 'set16_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Freizeit & Hobbys)',
            imageUrl: BUILTIN_SET_16_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Mein Hobby?:\nMeine Hobbys sind Schwimmen, Fahrrad fahren und Kochen. Am Wochenende probiere ich oft neue Rezepte aus.\n\n• Musik hören?:\nIch höre jeden Tag Musik, vor allem Pop und ruhige Gitarrenmusik beim Kochen.\n\n• Fahrrad fahren?:\nBei schönem Wetter fahre ich mit dem Fahrrad in den Park oder zur Arbeit — das dauert nur zwanzig Minuten.\n\n• Schwimmen?:\nIm Winter gehe ich einmal pro Woche ins Hallenbad schwimmen und im Sommer schwimme ich im Freibad.\n\n• Am Abend?:\nAbends nach 19 Uhr esse ich zu Abend, telefoniere mit meiner Familie und schaue manchmal Nachrichten.\n\n• Lieblingsfilm?:\nIch sehe sehr gern lustige Komödien und Tierdokumentationen im Kino oder zu Hause.',
        sampleDialogueOrSpeechEn:
          '• My hobby?:\nMy hobbies are swimming, cycling, and cooking. On weekends I often try out new recipes.\n\n• Listening to music?:\nI listen to music every day, especially pop and calm guitar music while cooking.\n\n• Cycling?:\nIn nice weather I ride my bike to the park or to work — it only takes twenty minutes.\n\n• Swimming?:\nIn winter I go swimming once a week at the indoor pool, and in summer I swim at the outdoor pool.\n\n• In the evening?:\nIn the evening after 7 PM I eat dinner, call my family, and sometimes watch the news.\n\n• Favorite movie?:\nI really enjoy watching funny comedies and wildlife documentaries at the cinema or at home.',
        durationMinutes: 3,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Über etwas sprechen (Situationen beschreiben)',
        instruction:
          'Situation: Sie bekommen drei Bilder. Wählen Sie ein Bild aus. Sprechen Sie über das Bild:',
        instructionEn:
          'Situation: You receive three pictures. Choose an image. Talk about the image: 1. What do you see? 2. How many people do you see? 3. Where are these people? 4. What are these people doing?',
        promptContent:
          'insgesamt 25 Punkte\nWählen Sie eines der drei Bilder (1, 2 oder 3) aus und sprechen Sie über das Bild anhand der 4 Leitfragen:',
        bulletPoints: [
          'Was sehen Sie?',
          'Wie viele Personen sehen Sie?',
          'Wo sind diese Personen?',
          'Was machen diese Personen?',
        ],
        usefulPhrases: [
          'Ich sehe zwei Fahrräder mit Helmen auf einem Weg / eine Gitarre und Musiknoten / Laufbänder und Hanteln im Fitnessstudio.',
          'Auf dem Bild sind zwei Freunde auf dem Fahrrad / zwei Personen auf dem Sofa / ein Sportler und eine Trainerin.',
          'Sie sind in der Natur auf einem Radweg / zu Hause im Wohnzimmer / in einem hellen Fitnessstudio.',
          'Sie machen einen Fahrradausflug / der Mann spielt Gitarre / die Trainerin erklärt das Training.',
        ],
        usefulPhrasesEn: [
          'I see two bicycles with helmets on a path / a guitar and sheet music / treadmills and dumbbells in the gym.',
          'In the picture there are two friends on bicycles / two people on the sofa / an athlete and a female trainer.',
          'They are in nature on a bike path / at home in the living room / in a bright gym.',
          'They are going on a bike trip / the man is playing guitar / the trainer is explaining the workout.',
        ],
        images: [
          {
            id: 'set16_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_16_PHOTOS.bild1,
          },
          {
            id: 'set16_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_16_PHOTOS.bild2,
          },
          {
            id: 'set16_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_16_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Fahrradtour im Grünen):\n1. Was sehen Sie? Ich sehe die Sonne, grüne Bäume, eine Wiese, einen Radweg und zwei Fahrräder.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen mit Fahrradhelmen: links eine Person in einer orangen Jacke und rechts einen Mann in einer blauen Jacke.\n3. Wo sind diese Personen? Sie sind draußen in der Natur auf einem Radweg.\n4. Was machen diese Personen? Sie machen bei sonnigem Wetter zusammen einen Ausflug mit dem Fahrrad.\n\nBild 2 (Musik spielen zu Hause):\n1. Was sehen Sie? Ich sehe ein türkisfarbenes Sofa, ein Fenster am Abend, eine braune Gitarre und bunte Musiknoten.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links einen Mann im roten Pullover mit der Gitarre, rechts eine Frau im gelben Pullover.\n3. Wo sind diese Personen? Sie sitzen zu Hause im Wohnzimmer.\n4. Was machen diese Personen? Der Mann spielt Gitarre und singt vielleicht ein Lied, während die Frau lächelnd zuhört.\n\nBild 3 (Im Fitnessstudio):\n1. Was sehen Sie? Ich sehe ein helles Fitnessstudio mit großen Fenstern, Laufbändern, Hanteln, einer blauen Wasserflasche und einem Klemmbrett.\n2. Wie viele Personen sehen Sie? Ich sehe im Vordergrund zwei Personen (einen jungen Mann im grauen T-Shirt und eine Trainerin im blauen Shirt) und mehrere andere Sportler im Hintergrund.\n3. Wo sind diese Personen? Sie sind in einem modernen Fitnessstudio.\n4. Was machen diese Personen? Der Mann macht eine Trainingspause, hält seine Wasserflasche und bespricht seinen Trainingsplan mit der Fitnesstrainerin.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (Cycling Trip):\n1. What do you see? I see the sun, green trees, a meadow, a bike path, and two bicycles.\n2. How many people do you see? I see two people wearing bike helmets: on the left someone in an orange jacket and on the right a man in a blue jacket.\n3. Where are these people? They are outdoors in nature on a cycle path.\n4. What are these people doing? They are going on a bike ride together in sunny weather.\n\nPicture 2 (Playing Music at Home):\n1. What do you see? I see a teal sofa, a dark window at night, a brown guitar, and colorful music notes.\n2. How many people do you see? I see two people: on the left a man in a red sweater with the guitar, and on the right a woman in a yellow sweater.\n3. Where are these people? They are sitting at home in the living room.\n4. What are these people doing? The man is playing the guitar and perhaps singing a song while the woman listens happily.\n\nPicture 3 (At the Fitness Gym):\n1. What do you see? I see a bright fitness gym with large windows, treadmills, dumbbells, a blue water bottle, and a clipboard.\n2. How many people do you see? I see two people in the foreground (a young man in a gray T-shirt and a trainer in a navy shirt) plus several people exercising in the background.\n3. Where are these people? They are inside a modern fitness gym.\n4. What are these people doing? The man is taking a break with his water bottle and discussing his workout plan with the fitness trainer.',
        durationMinutes: 4,
      },
      {
        teilNumber: 3,
        title: 'Aufgabe 3 | Miteinander sprechen (in Alltagssituationen sprechen)',
        instruction:
          'Situation: Sie sind nun in der Situation des gewählten Bildes. Spielen Sie diese Situation mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner.',
        instructionEn:
          'Situation: You are now in the situation of the chosen picture. Act out this situation with your conversation partner.',
        promptContent:
          'insgesamt 25 Punkte\nSpielen Sie diese Situation gemeinsam mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner.',
        bulletPoints: [],
        usefulPhrases: [
          'Guten Tag! Eine Tageskarte für das Schwimmbad, bitte.',
          'Wie viel kostet der Eintritt für Erwachsene / Studenten?',
          'Bis wann ist das Schwimmbad heute geöffnet?',
          'Wo sind die Umkleidekabinen und die Schließfächer?',
          'Kann ich hier auch ein Handtuch oder eine Schwimmbrille ausleihen?',
        ],
        usefulPhrasesEn: [
          'Good day! One day ticket for the swimming pool, please.',
          'How much is admission for adults / students?',
          'Until what time is the swimming pool open today?',
          'Where are the changing rooms and the lockers?',
          'Can I also rent a towel or swimming goggles here?',
        ],
        images: [
          {
            id: 'set16_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Schwimmbadkasse)',
            imageUrl: BUILTIN_SET_16_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte die Besucherin rechts mit der Badetasche sein!\nExaminer: Guten Tag! Herzlich willkommen im Stadtbad. Möchten Sie eine Eintrittskarte kaufen?\nStudent: Guten Tag! Ja, bitte. Eine Tageskarte für eine Erwachsene. Wie viel kostet der Eintritt?\nExaminer: Eine Tageskarte kostet 6 Euro. Haben Sie vielleicht einen Studentenausweis?\nStudent: Nein, leider nicht mehr, ich arbeite schon. Gibt es auch eine Zehnerkarte?\nExaminer: Ja, eine Zehnerkarte kostet 50 Euro — damit sparen Sie 10 Euro.\nStudent: Für heute nehme ich erstmal nur eine Tageskarte, bitte. Bis wann haben Sie heute geöffnet?\nExaminer: Wir haben heute bis 21:30 Uhr geöffnet.\nStudent: Prima! Wo sind die Umkleidekabinen und brauche ich eine Münze für den Schrank?\nExaminer: Die Umkleiden sind gleich links durch die blaue Tür. Für die Schließfächer brauchen Sie eine 1-Euro-Münze — oder Ihr Armband.\nStudent: Verstehe! Und wie warm ist das Wasser im großen Becken?\nExaminer: Im Sportbecken hat das Wasser angenehme 26 Grad. Hier ist Ihr Ticket — viel Spaß beim Schwimmen!\nStudent: Vielen Dank! Einen schönen Tag noch!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the visitor on the right with the swim bag!\nExaminer: Good day! Welcome to the city swimming pool. Would you like to buy an entry ticket?\nStudent: Good day! Yes, please. One day pass for an adult. How much does admission cost?\nExaminer: A day pass costs 6 euros. Do you happen to have a student ID?\nStudent: No, unfortunately not anymore, I already work. Do you also offer a ten-visit pass?\nExaminer: Yes, a ten-visit pass costs 50 euros — you save 10 euros that way.\nStudent: For today I will just take one day pass, please. Until when are you open today?\nExaminer: We are open until 9:30 PM today.\nStudent: Great! Where are the changing rooms and do I need a coin for the locker?\nExaminer: The changing rooms are straight to the left through the blue door. For the lockers you need a 1-euro coin — or your wristband.\nStudent: Got it! And how warm is the water in the main pool?\nExaminer: In the lap pool the water is a pleasant 26 degrees. Here is your ticket — enjoy your swim!\nStudent: Thank you very much! Have a nice day!',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-17',
    title: 'ÖSD A1 Satz 17: Feste, Geschenke & Einen Termin beim Friseur machen',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Geschenke & Farben (6 Themenblasen), Blumenladen/Geburtstag/Optiker & Beim Friseur',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction:
          'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 4 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen zu diesen Themen auch Fragen stellen.',
        instructionEn:
          'Situation: Your conversation partner would like to get to know you. Choose 4 topics and say a few sentences about each topic. Your conversation partner can also ask you questions about these topics.',
        promptContent:
          'insgesamt ca. 10 Minuten, max. 25 Punkte\nWählen Sie 4 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Meine Lieblingsfarbe ist Dunkelblau, weil sie sehr ruhig ist.',
          'Zum Geburtstag schenke ich meiner Mutter immer bunte Blumen.',
          'Für eine Party kaufe ich gern ein kleines Geschenk oder Schokolade.',
          'Am Wochenende habe ich eine Einladung zum Essen bei Freunden.',
          'Nach Feierabend trinke ich eine Tasse Tee und ruhe mich aus.',
        ],
        usefulPhrasesEn: [
          'My favorite color is dark blue because it is very calm.',
          'For her birthday I always give my mother colorful flowers.',
          'For a party I like buying a small gift or chocolate.',
          'On the weekend I have an invitation for dinner at friends’ house.',
          'After work I drink a cup of tea and rest.',
        ],
        images: [
          {
            id: 'set17_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Feste & Alltag)',
            imageUrl: BUILTIN_SET_17_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Geschenke?:\nIch mache sehr gern Geschenke! Meistens kaufe ich ein schönes Buch, Blumen oder eine gute Tafel Schokolade.\n\n• Blumen?:\nMeine Lieblingsblumen sind gelbe Sonnenblumen und rote Tulpen. Sie machen jedes Zimmer freundlich.\n\n• Lieblingsfarbe?:\nMeine Lieblingsfarbe ist Grün, weil ich die Natur, Bäume und Wälder sehr mag.\n\n• Kleidung?:\nIm Büro trage ich ein weißes Hemd oder eine Bluse, in der Freizeit am liebsten Jeans und Turnschuhe.\n\n• Einladung?:\nLetzten Samstag hatte ich eine Einladung zur Geburtstagsfeier meiner Kollegin. Es gab Kuchen und Musik.\n\n• Feierabend?:\nNach Feierabend um 17 Uhr gehe ich kurz einkaufen und treffe mich manchmal mit Freunden auf einen Kaffee.',
        sampleDialogueOrSpeechEn:
          '• Gifts?:\nI really enjoy giving gifts! Usually I buy a nice book, flowers, or a good bar of chocolate.\n\n• Flowers?:\nMy favorite flowers are yellow sunflowers and red tulips. They make every room cheerful.\n\n• Favorite color?:\nMy favorite color is green because I really love nature, trees, and forests.\n\n• Clothing?:\nAt the office I wear a white shirt or blouse, and in my free time mostly jeans and sneakers.\n\n• Invitation?:\nLast Saturday I had an invitation to my colleague’s birthday party. There was cake and music.\n\n• After work?:\nAfter finishing work at 5 PM I do quick grocery shopping and sometimes meet friends for coffee.',
        durationMinutes: 3,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Über etwas sprechen (Situationen beschreiben)',
        instruction:
          'Situation: Sie bekommen drei Bilder. Wählen Sie ein Bild aus. Sprechen Sie über das Bild:',
        instructionEn:
          'Situation: You receive three pictures. Choose an image. Talk about the image: 1. What do you see? 2. How many people do you see? 3. Where are these people? 4. What are these people doing?',
        promptContent:
          'insgesamt 25 Punkte\nWählen Sie eines der drei Bilder (1, 2 oder 3) aus und sprechen Sie über das Bild anhand der 4 Leitfragen:',
        bulletPoints: [
          'Was sehen Sie?',
          'Wie viele Personen sehen Sie?',
          'Wo sind diese Personen?',
          'Was machen diese Personen?',
        ],
        usefulPhrases: [
          'Ich sehe bunte Tulpen und Sonnenblumen / eine Geburtstagstorte mit Kerzen und Luftballons / bunte Brillen im Regal.',
          'Auf dem Bild gibt es eine Floristin und eine Kundin / drei feiernde Freunde / einen Optiker und eine Kundin.',
          'Sie sind im Blumenladen / auf einer Geburtstagsparty zu Hause / beim Optiker.',
          'Sie bindet einen Blumenstrauß / sie feiern Geburtstag / die Frau probiert eine rote Brille an.',
        ],
        usefulPhrasesEn: [
          'I see colorful tulips and sunflowers / a birthday cake with candles and balloons / colorful glasses on the shelf.',
          'In the picture there are a florist and a customer / three celebrating friends / an optician and a customer.',
          'They are in the flower shop / at a birthday party at home / at the optician’s.',
          'She is tying a bouquet / they are celebrating a birthday / the woman is trying on red glasses.',
        ],
        images: [
          {
            id: 'set17_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_17_PHOTOS.bild1,
          },
          {
            id: 'set17_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_17_PHOTOS.bild2,
          },
          {
            id: 'set17_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_17_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Im Blumenladen):\n1. Was sehen Sie? Ich sehe viele bunte Blumen — rosa Tulpen und gelbe Sonnenblumen — und eine Holztheke.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Frauen: links eine Floristin mit grüner Schürze, rechts eine Kundin im hellen Mantel.\n3. Wo sind diese Personen? Sie sind in einem schönen Blumenladen.\n4. Was machen diese Personen? Die Kundin kauft einen Blumenstrauß und die Floristin verpackt ihn freundlich.\n\nBild 2 (Geburtstagsparty mit Kuchen):\n1. Was sehen Sie? Ich sehe vier bunte Luftballons, einen Tisch mit weißer Decke, eine rosa Torte mit drei Kerzen und ein rotes Geschenk.\n2. Wie viele Personen sehen Sie? Ich sehe drei Personen: eine Frau in Rosa, einen Mann im blauen Hemd und einen älteren Mann in Grün.\n3. Wo sind diese Personen? Sie sind zu Hause in einem Zimmer.\n4. Was machen diese Personen? Sie feiern gemeinsam einen Geburtstag, singen und schneiden gleich den Kuchen an.\n\nBild 3 (Beim Optiker):\n1. Was sehen Sie? Ich sehe ein Regal mit vielen bunten Brillen, einen großen Spiegel und eine Holztheke.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links einen Optiker im weißen Kittel und rechts eine Kundin im grünen Pullover.\n3. Wo sind diese Personen? Sie sind in einem Optikergeschäft.\n4. Was machen diese Personen? Die Kundin probiert eine neue rote Brille an und der Optiker berät sie.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (At the Flower Shop):\n1. What do you see? I see lots of colorful flowers — pink tulips and yellow sunflowers — and a wooden counter.\n2. How many people do you see? I see two women: on the left a florist in a green apron, on the right a customer in a cream coat.\n3. Where are these people? They are inside a lovely flower shop.\n4. What are these people doing? The customer is buying a bouquet and the florist is wrapping it kindly.\n\nPicture 2 (Birthday Party):\n1. What do you see? I see four colorful balloons, a table with a white cloth, a pink birthday cake with three lit candles, and a red gift box.\n2. How many people do you see? I see three people: a woman in pink, a man in blue, and an older man in green.\n3. Where are these people? They are at home in a room.\n4. What are these people doing? They are celebrating a birthday together and about to cut the cake.\n\nPicture 3 (At the Optician):\n1. What do you see? I see a display shelf with many colorful eyeglasses, a large mirror, and a wooden counter.\n2. How many people do you see? I see two people: on the left an optician in a white coat and on the right a customer in a teal top.\n3. Where are these people? They are in an optician’s shop.\n4. What are these people doing? The customer is trying on a new pair of red glasses and the optician is advising her.',
        durationMinutes: 4,
      },
      {
        teilNumber: 3,
        title: 'Aufgabe 3 | Miteinander sprechen (in Alltagssituationen sprechen)',
        instruction:
          'Situation: Sie sind nun in der Situation des gewählten Bildes. Spielen Sie diese Situation mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner.',
        instructionEn:
          'Situation: You are now in the situation of the chosen picture. Act out this situation with your conversation partner.',
        promptContent:
          'insgesamt 25 Punkte\nSpielen Sie diese Situation gemeinsam mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner.',
        bulletPoints: [],
        usefulPhrases: [
          'Guten Tag! Ich möchte gern meine Haare schneiden lassen.',
          'Bitte nicht zu kurz — nur die Spitzen schneiden!',
          'Möchten Sie die Haare vorher waschen?',
          'Wie viel kostet Waschen, Schneiden und Föhnen?',
          'Vielen Dank! Die Frisur gefällt mir sehr gut.',
        ],
        usefulPhrasesEn: [
          'Good day! I would like to get my hair cut.',
          'Not too short, please — just trim the ends!',
          'Would you like your hair washed beforehand?',
          'How much do washing, cutting, and blow-drying cost?',
          'Thank you very much! I like the hairstyle very much.',
        ],
        images: [
          {
            id: 'set17_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Beim Friseur)',
            imageUrl: BUILTIN_SET_17_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte die Kundin auf dem Friseurstuhl sein!\nExaminer: Guten Tag und herzlich willkommen im Friseursalon! Was darf ich heute für Ihre Haare tun?\nStudent: Guten Tag! Ich hätte gern einen neuen Haarschnitt, bitte — am Wochenende bin ich auf einer Feier.\nExaminer: Sehr gerne! Wie kurz sollen wir die Haare schneiden?\nStudent: Bitte nur ungefähr drei Zentimeter abschneiden, nicht zu kurz! Und vielleicht ein bisschen Stufen vorn.\nExaminer: Alles klar, das sieht bestimmt toll aus. Soll ich die Haare zuerst waschen?\nStudent: Ja, gern! Wie viel kostet Waschen, Schneiden und Föhnen zusammen?\nExaminer: Das kostet insgesamt 38 Euro.\nStudent: Das ist völlig in Ordnung. Haben Sie auch ein Haaröl oder Shampoo für trockene Haare?\nExaminer: Ja, wir benutzen ein mildes Pflegeshampoo. Möchten Sie beim Schneiden einen Kaffee oder ein Glas Wasser?\nStudent: Ein Glas stilles Wasser, bitte. Vielen Dank!\nExaminer: Bitte sehr! ... So, wir sind fertig. Wie gefällt Ihnen das Ergebnis im Spiegel?\nStudent: Oh, das sieht wunderbar aus! Vielen herzlichen Dank! Kann ich bar bezahlen?\nExaminer: Natürlich, sehr gern. Auf Wiedersehen und viel Spaß bei Ihrer Feier!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the customer sitting in the salon chair!\nExaminer: Good day and welcome to the hair salon! What may I do for your hair today?\nStudent: Good day! I would like a new haircut, please — I am going to a party on the weekend.\nExaminer: With pleasure! How short should we cut your hair?\nStudent: Please cut off only about three centimeters, not too short! And maybe a few layers in the front.\nExaminer: Understood, that will certainly look great. Should I wash your hair first?\nStudent: Yes, please! How much do washing, cutting, and blow-drying cost together?\nExaminer: That costs 38 euros in total.\nStudent: That is completely fine. Do you also have a gentle shampoo for dry hair?\nExaminer: Yes, we use a mild nourishing shampoo. Would you like a coffee or a glass of water while I cut?\nStudent: A glass of still water, please. Thank you!\nExaminer: Here you go! ... So, we are finished. How do you like the result in the mirror?\nStudent: Oh, that looks wonderful! Thank you very much! May I pay in cash?\nExaminer: Of course, with pleasure. Goodbye and enjoy your party!',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-18',
    title: 'ÖSD A1 Satz 18: Wochenende, Café & Eis bestellen in der Eisdiele',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Café, Kuchen & Freizeit (6 Themenblasen), Picknick/Terrasse/Geschenkeladen & Eisdiele',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction:
          'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 4 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen zu diesen Themen auch Fragen stellen.',
        instructionEn:
          'Situation: Your conversation partner would like to get to know you. Choose 4 topics and say a few sentences about each topic. Your conversation partner can also ask you questions about these topics.',
        promptContent:
          'insgesamt ca. 10 Minuten, max. 25 Punkte\nWählen Sie 4 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Mein Lieblingscafé heißt Café Sonne — dort schmeckt der Cappuccino sehr gut.',
          'Im Sommer esse ich am liebsten Erdbeer- und Schokoladeneis.',
          'Am Wochenende mache ich bei gutem Wetter gern ein Picknick im Park.',
          'Mein Lieblingsobst sind Äpfel, Erdbeeren und frische Orangen.',
          'Mit meinen Freunden lache ich viel und gehe gern Eis essen.',
        ],
        usefulPhrasesEn: [
          'My favorite café is called Café Sonne — the cappuccino tastes great there.',
          'In summer I like eating strawberry and chocolate ice cream best.',
          'On the weekend I like having a picnic in the park when the weather is good.',
          'My favorite fruit is apples, strawberries, and fresh oranges.',
          'With my friends I laugh a lot and like going out for ice cream.',
        ],
        images: [
          {
            id: 'set18_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Café & Wochenende)',
            imageUrl: BUILTIN_SET_18_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Lieblingscafé?:\nMein Lieblingscafé liegt in der Altstadt. Ich sitze dort gern auf der Terrasse und trinke einen Milchkaffee.\n\n• Kuchen & Eis?:\nSonntags nachmittags esse ich manchmal ein Stück Apfelkuchen oder zwei Kugeln Eis in der Waffel.\n\n• Picknick?:\nIm Juni mache ich mit meinen Freunden oft ein Picknick auf der Wiese mit Obst, Brot, Käse und Limonade.\n\n• Lieblingsobst?:\nIch esse jeden Tag frisches Obst — besonders gern süße Erdbeeren, Bananen und grüne Äpfel.\n\n• Wochenende?:\nAm Samstag schlafe ich bis neun Uhr aus, kaufe auf dem Markt ein und besuche am Nachmittag meine Freunde.\n\n• Mit Freunden?:\nMit meinen Freunden gehe ich ins Café, wir spielen Brettspiele oder fahren zusammen an den See.',
        sampleDialogueOrSpeechEn:
          '• Favorite café?:\nMy favorite café is in the old town. I like sitting there on the terrace and drinking a café au lait.\n\n• Cake & ice cream?:\nOn Sunday afternoons I sometimes eat a slice of apple cake or two scoops of ice cream in a cone.\n\n• Picnic?:\nIn June I often have a picnic on the grass with my friends with fruit, bread, cheese, and lemonade.\n\n• Favorite fruit?:\nI eat fresh fruit every day — especially sweet strawberries, bananas, and green apples.\n\n• Weekend?:\nOn Saturday I sleep in until nine o’clock, shop at the market, and visit my friends in the afternoon.\n\n• With friends?:\nWith my friends I go to a café, play board games, or drive to the lake together.',
        durationMinutes: 3,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Über etwas sprechen (Situationen beschreiben)',
        instruction:
          'Situation: Sie bekommen drei Bilder. Wählen Sie ein Bild aus. Sprechen Sie über das Bild:',
        instructionEn:
          'Situation: You receive three pictures. Choose an image. Talk about the image: 1. What do you see? 2. How many people do you see? 3. Where are these people? 4. What are these people doing?',
        promptContent:
          'insgesamt 25 Punkte\nWählen Sie eines der drei Bilder (1, 2 oder 3) aus und sprechen Sie über das Bild anhand der 4 Leitfragen:',
        bulletPoints: [
          'Was sehen Sie?',
          'Wie viele Personen sehen Sie?',
          'Wo sind diese Personen?',
          'Was machen diese Personen?',
        ],
        usefulPhrases: [
          'Ich sehe eine rot-weiße Picknickdecke und einen Korb / Croissants und Kaffee auf der Terrasse / bunte Geschenke im Laden.',
          'Auf dem Bild gibt es drei Freunde / ein junges Paar / einen Vater mit Kind und eine Verkäuferin.',
          'Sie sind auf einer grünen Parkwiese / vor einem Café / in einem Geschenkeladen.',
          'Sie machen zusammen ein Picknick / sie frühstücken draußen / sie kaufen ein Geburtstagsgeschenk.',
        ],
        usefulPhrasesEn: [
          'I see a red-and-white picnic blanket and a basket / croissants and coffee on the terrace / colorful gifts in the shop.',
          'In the picture there are three friends / a young couple / a father with a child and a saleswoman.',
          'They are on a green park lawn / outside a café / in a gift shop.',
          'They are having a picnic together / having breakfast outdoors / buying a birthday present.',
        ],
        images: [
          {
            id: 'set18_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_18_PHOTOS.bild1,
          },
          {
            id: 'set18_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_18_PHOTOS.bild2,
          },
          {
            id: 'set18_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_18_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Picknick im Park):\n1. Was sehen Sie? Ich sehe eine grüne Wiese, die Sonne, einen großen Baum, eine rot-weiße Decke, einen Picknickkorb, Brot, Obst und eine Flasche.\n2. Wie viele Personen sehen Sie? Ich sehe drei junge Freunde: eine Frau in Blau und zwei Personen in Rot und Gelb-Orange.\n3. Wo sind diese Personen? Sie sind draußen in einem sonnigen Park.\n4. Was machen diese Personen? Sie sitzen auf der Picknickdecke, essen zusammen frische Sachen und reden.\n\nBild 2 (Frühstück auf der Terrasse):\n1. Was sehen Sie? Ich sehe ein Café mit roter Markise, einen kleinen runden Tisch, ein Croissant, zwei Kaffeetassen und ein Glas Orangensaft.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links eine Frau im grünen Pullover und rechts einen Mann im blauen Pullover.\n3. Wo sind diese Personen? Sie sitzen draußen auf der Terrasse eines Cafés.\n4. Was machen diese Personen? Sie essen gemütlich zusammen Frühstück und genießen das sonnige Wetter.\n\nBild 3 (Im Geschenkeladen):\n1. Was sehen Sie? Ich sehe weiße Regale mit bunten Geschenken, einen braunen Teddybären, eine Holztheke und eine rote Geschenkbox mit gelbem Band.\n2. Wie viele Personen sehen Sie? Ich sehe drei Personen: einen Vater im blauen Pullover mit seinem Kind in Gelb sowie eine Verkäuferin in Rosa.\n3. Wo sind diese Personen? Sie sind in einem Spielzeug- und Geschenkeladen.\n4. Was machen diese Personen? Der Vater und das Kind suchen ein schönes Geschenk aus und bezahlen an der Theke.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (Picnic in the Park):\n1. What do you see? I see a green lawn, the sun, a large tree, a red-and-white checkered blanket, a picnic basket, bread, fruit, and a bottle.\n2. How many people do you see? I see three young friends: a woman in blue and two friends in red and orange.\n3. Where are these people? They are outdoors in a sunny park.\n4. What are these people doing? They are sitting on the picnic blanket eating fresh food and chatting together.\n\nPicture 2 (Breakfast on the Café Terrace):\n1. What do you see? I see a café with a red awning, a small round wooden table, a croissant, two coffee cups, and a glass of orange juice.\n2. How many people do you see? I see two people: on the left a woman in a green sweater and on the right a man in a blue sweater.\n3. Where are these people? They are sitting outdoors on a café terrace.\n4. What are these people doing? They are eating breakfast comfortably together and enjoying the sunny weather.\n\nPicture 3 (At the Gift & Toy Shop):\n1. What do you see? I see white shelves with colorful gifts, a brown teddy bear, a wooden counter, and a red gift box with a yellow ribbon.\n2. How many people do you see? I see three people: a father in a blue sweater with his young child in yellow, and a saleswoman in pink.\n3. Where are these people? They are inside a toy and gift shop.\n4. What are these people doing? The father and child are picking out a nice gift and buying it at the counter.',
        durationMinutes: 4,
      },
      {
        teilNumber: 3,
        title: 'Aufgabe 3 | Miteinander sprechen (in Alltagssituationen sprechen)',
        instruction:
          'Situation: Sie sind nun in der Situation des gewählten Bildes. Spielen Sie diese Situation mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner.',
        instructionEn:
          'Situation: You are now in the situation of the chosen picture. Act out this situation with your conversation partner.',
        promptContent:
          'insgesamt 25 Punkte\nSpielen Sie diese Situation gemeinsam mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner.',
        bulletPoints: [],
        usefulPhrases: [
          'Guten Tag! Wir hätten gern zwei Kugeln Eis in der Waffel.',
          'Welche Sorten haben Sie heute?',
          'Eine Kugel Erdbeere und eine Kugel Schokolade, bitte!',
          'Wie viel kostet eine Kugel Eis?',
          'Mit Sahne oder ohne Sahne? — Mit Sahne, bitte!',
        ],
        usefulPhrasesEn: [
          'Good day! We would like two scoops of ice cream in a cone.',
          'Which flavors do you have today?',
          'One scoop of strawberry and one scoop of chocolate, please!',
          'How much does one scoop of ice cream cost?',
          'With whipped cream or without whipped cream? — With whipped cream, please!',
        ],
        images: [
          {
            id: 'set18_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (In der Eisdiele)',
            imageUrl: BUILTIN_SET_18_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte die Mutter links mit dem kleinen Jungen sein!\nExaminer: Guten Tag! Herzlich willkommen in unserer Eisdiele! Was darf ich Ihnen geben?\nStudent: Guten Tag! Mein Sohn und ich möchten gern Eis bestellen. Welche Sorten haben Sie heute?\nExaminer: Heute haben wir frische Erdbeere, Zitrone, Schokolade, Vanille und Pistazie. Was möchtest du denn, Kleiner?\nStudent: Er zeigt auf das Erdbeereis! Er möchte bitte eine Kugel Erdbeere in der Waffel.\nExaminer: Sehr gerne, eine Waffel mit Erdbeere! Und was möchten Sie?\nStudent: Für mich bitte zwei Kugeln: einmal Schokolade und einmal Zitrone im Becher.\nExaminer: Möchten Sie vielleicht auch Schlagsahne darauf?\nStudent: Nein, danke, lieber ohne Sahne. Wie viel kostet eine Kugel Eis bei Ihnen?\nExaminer: Eine Kugel kostet 1,80 Euro — also kosten die drei Kugeln zusammen 5,40 Euro.\nStudent: Alles klar! Kann ich auch gleich noch einen kleinen Espresso zum Mitnehmen bestellen?\nExaminer: Ja, sehr gern! Ein Espresso kostet 2 Euro, das sind zusammen 7 Euro 40.\nStudent: Hier sind 10 Euro. Stimmt so — der Rest ist Trinkgeld!\nExaminer: Vielen herzlichen Dank! Lassen Sie sich das Eis schmecken und einen schönen Tag noch!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the mother on the left with the little boy!\nExaminer: Good day! Welcome to our ice cream parlor! What may I get for you?\nStudent: Good day! My son and I would like to order ice cream. Which flavors do you have today?\nExaminer: Today we have fresh strawberry, lemon, chocolate, vanilla, and pistachio. What would you like, little one?\nStudent: He is pointing at the strawberry ice cream! He would like one scoop of strawberry in a cone, please.\nExaminer: Gladly, one cone with strawberry! And what would you like?\nStudent: For me two scoops, please: one chocolate and one lemon in a cup.\nExaminer: Would you also like whipped cream on top?\nStudent: No thank you, better without whipped cream. How much does one scoop cost here?\nExaminer: One scoop costs 1.80 euros — so the three scoops come to 5.40 euros together.\nStudent: Got it! Could I also order a small espresso to go right now?\nExaminer: Yes, of course! An espresso costs 2 euros, so altogether that is 7 euros 40.\nStudent: Here are 10 euros. Keep the change!\nExaminer: Thank you very much! Enjoy your ice cream and have a lovely day!',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-19',
    title: 'ÖSD A1 Satz 19: Arbeit, Sprachkurs & Gespräch im Büro',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Arbeit & Deutsch lernen (6 Themenblasen), Sprachschule/Tandem/Schreibwaren & Im Büro',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction:
          'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 4 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen zu diesen Themen auch Fragen stellen.',
        instructionEn:
          'Situation: Your conversation partner would like to get to know you. Choose 4 topics and say a few sentences about each topic. Your conversation partner can also ask you questions about these topics.',
        promptContent:
          'insgesamt ca. 10 Minuten, max. 25 Punkte\nWählen Sie 4 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Mein Arbeitsplatz ist in einem Büro im Stadtzentrum.',
          'Ich lerne Deutsch, weil ich hier arbeiten und mit den Menschen sprechen möchte.',
          'Meine Kolleginnen und Kollegen sind sehr nett und helfen mir oft.',
          'In der Mittagspause essen wir oft zusammen in der Kantine.',
          'Für meinen Kurs brauche ich Hefte, Stifte und ein Wörterbuch.',
        ],
        usefulPhrasesEn: [
          'My workplace is in an office in the city center.',
          'I am learning German because I want to work here and talk with people.',
          'My colleagues are very nice and often help me.',
          'During the lunch break we often eat together in the cafeteria.',
          'For my course I need notebooks, pens, and a dictionary.',
        ],
        images: [
          {
            id: 'set19_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Arbeit & Deutsch lernen)',
            imageUrl: BUILTIN_SET_19_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Arbeitsplatz?:\nIch arbeite von Montag bis Freitag in einer Firma im Zentrum. Mein Arbeitsplatz ist ein helles Büro mit einem großen Schreibtisch.\n\n• Deutsch lernen?:\nIch besuche dreimal pro Woche am Abend einen Deutschkurs, weil ich bald das ÖSD-Zertifikat bestehen möchte.\n\n• Kollegen?:\nIn meinem Team arbeiten sechs Personen. Meine Kollegen sind sehr freundlich und wir sprechen bei der Pause zusammen Deutsch.\n\n• Mittagspause?:\nUm zwölf Uhr dreißig habe ich dreißig Minuten Mittagspause. Dann esse ich ein Brot mit Käse oder einen warmen Salat.\n\n• Schreibwaren?:\nFür das Büro und für den Kurs kaufe ich oft neue Kugelschreiber, Marker und karierte Hefte.\n\n• Zukunftspläne?:\nNächstes Jahr möchte ich noch besser Deutsch sprechen und eine Weiterbildung machen.',
        sampleDialogueOrSpeechEn:
          '• Workplace?:\nI work Monday to Friday in a company in the city center. My workplace is a bright office with a large desk.\n\n• Learning German?:\nI attend a German class three times a week in the evening because I would like to pass the ÖSD certificate soon.\n\n• Colleagues?:\nSix people work in my team. My colleagues are very friendly and we speak German together during our break.\n\n• Lunch break?:\nAt 12:30 PM I have a thirty-minute lunch break. Then I eat a cheese sandwich or a warm salad.\n\n• Stationery?:\nFor the office and for class I often buy new ballpoint pens, highlighters, and grid notebooks.\n\n• Future plans?:\nNext year I would like to speak German even better and take further professional training.',
        durationMinutes: 3,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Über etwas sprechen (Situationen beschreiben)',
        instruction:
          'Situation: Sie bekommen drei Bilder. Wählen Sie ein Bild aus. Sprechen Sie über das Bild:',
        instructionEn:
          'Situation: You receive three pictures. Choose an image. Talk about the image: 1. What do you see? 2. How many people do you see? 3. Where are these people? 4. What are these people doing?',
        promptContent:
          'insgesamt 25 Punkte\nWählen Sie eines der drei Bilder (1, 2 oder 3) aus und sprechen Sie über das Bild anhand der 4 Leitfragen:',
        bulletPoints: [
          'Was sehen Sie?',
          'Wie viele Personen sehen Sie?',
          'Wo sind diese Personen?',
          'Was machen diese Personen?',
        ],
        usefulPhrases: [
          'Ich sehe Kursbücher, Hefte und Kaffeetassen / zwei Lernende beim Sprachtandem / Regale mit Heften und Stiften.',
          'Auf dem Bild gibt es drei Kursteilnehmer / zwei Lernpartner / einen Kunden und eine Verkäuferin.',
          'Sie sind in einer Sprachschule / zu Hause am Schreibtisch / in einem Schreibwarengeschäft.',
          'Sie trinken Kaffee in der Pause / sie lernen zusammen Deutsch / er kauft ein gelbes Heft.',
        ],
        usefulPhrasesEn: [
          'I see coursebooks, notebooks, and coffee cups / two learners in a language tandem / shelves with notebooks and pens.',
          'In the picture there are three course participants / two study partners / a customer and a saleswoman.',
          'They are in a language school / at home at a desk / in a stationery shop.',
          'They are drinking coffee during the break / studying German together / he is buying a yellow notebook.',
        ],
        images: [
          {
            id: 'set19_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_19_PHOTOS.bild1,
          },
          {
            id: 'set19_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_19_PHOTOS.bild2,
          },
          {
            id: 'set19_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_19_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Pause in der Sprachschule):\n1. Was sehen Sie? Ich sehe einen Holztisch, Kaffeetassen, eine Wasserflasche, offene Kursbücher, Hefte und im Hintergrund ein großes Fenster und ein Bücherregal.\n2. Wie viele Personen sehen Sie? Am Tisch sitzen drei lächelnde Erwachsene (zwei Frauen und ein Mann) und im Hintergrund sitzen noch weitere Gäste.\n3. Wo sind diese Personen? Sie sind in der Cafeteria einer Sprachschule.\n4. Was machen diese Personen? Sie machen Pause nach dem Unterricht, trinken Kaffee und unterhalten sich fröhlich.\n\nBild 2 (Sprachtandem am Tisch):\n1. Was sehen Sie? Ich sehe einen kleinen Holztisch, zwei Bücher (weiß und gelb), zwei Tassen und ein helles Fenster.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links eine Frau im lila Pullover, rechts einen Mann im blauen Pullover.\n3. Wo sind diese Personen? Sie sind in einem Lernzimmer oder Lerncafé.\n4. Was machen diese Personen? Sie lernen zusammen eine Sprache und helfen sich gegenseitig bei den Übungen.\n\nBild 3 (Im Schreibwarengeschäft):\n1. Was sehen Sie? Ich sehe Regale mit bunten Ordnern, Stiften und Notizblöcken sowie eine Holztheke.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links einen Mann im roten Pullover mit einem gelben Heft und rechts eine Verkäuferin im grünen Pullover.\n3. Wo sind diese Personen? Sie sind in einem Schreibwarengeschäft.\n4. Was machen diese Personen? Der Mann kauft Schul- oder Büromaterial ein und bezahlt an der Theke.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (Break at the Language School):\n1. What do you see? I see a wooden table, coffee mugs, a water bottle, open textbooks, notebooks, and in the background a large window and a bookshelf.\n2. How many people do you see? Three smiling adults (two women and a man) are sitting at the table, with more people in the background.\n3. Where are these people? They are in the lounge or café of a language school.\n4. What are these people doing? They are taking a break after class, drinking coffee, and talking cheerfully together.\n\nPicture 2 (Language Tandem):\n1. What do you see? I see a small wooden table, two books (white and yellow), two coffee cups, and a bright window.\n2. How many people do you see? I see two people: on the left a woman in a purple sweater and on the right a man in a blue sweater.\n3. Where are these people? They are in a study room or café.\n4. What are these people doing? They are practicing languages together and helping each other with exercises.\n\nPicture 3 (At the Stationery Store):\n1. What do you see? I see shelves with colorful binders, pens, and notepads, plus a wooden counter.\n2. How many people do you see? I see two people: on the left a man in a red sweater holding a yellow notebook and on the right a saleswoman in a teal top.\n3. Where are these people? They are inside a stationery shop.\n4. What are these people doing? The man is buying school or office supplies and paying at the counter.',
        durationMinutes: 4,
      },
      {
        teilNumber: 3,
        title: 'Aufgabe 3 | Miteinander sprechen (in Alltagssituationen sprechen)',
        instruction:
          'Situation: Sie sind nun in der Situation des gewählten Bildes. Spielen Sie diese Situation mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner.',
        instructionEn:
          'Situation: You are now in the situation of the chosen picture. Act out this situation with your conversation partner.',
        promptContent:
          'insgesamt 25 Punkte\nSpielen Sie diese Situation gemeinsam mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner.',
        bulletPoints: [],
        usefulPhrases: [
          'Guten Tag! Vielen Dank für die Einladung zum Vorstellungsgespräch.',
          'Ich habe drei Jahre als Bürokaufmann gearbeitet.',
          'Wie sind die Arbeitszeiten in Ihrer Firma?',
          'Ab wann könnte ich die neue Stelle anfangen?',
          'Wie viele Urlaubstage gibt es pro Jahr?',
        ],
        usefulPhrasesEn: [
          'Good day! Thank you very much for the invitation to the job interview.',
          'I worked for three years as an office clerk.',
          'What are the working hours at your company?',
          'From when could I start the new position?',
          'How many vacation days are there per year?',
        ],
        images: [
          {
            id: 'set19_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Vorstellungsgespräch im Büro)',
            imageUrl: BUILTIN_SET_19_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte der Bewerber rechts im hellblauen Hemd sein!\nExaminer: Guten Tag und herzlich willkommen! Schön, dass Sie heute zum Gespräch gekommen sind.\nStudent: Guten Tag, Frau Müller! Vielen herzlichen Dank für die Einladung.\nExaminer: Ich habe Ihre Bewerbung hier auf dem Tisch. Erzählen Sie mir kurz: Was haben Sie bisher gearbeitet?\nStudent: Ich habe drei Jahre in einem Servicebüro gearbeitet, E-Mails beantwortet und Termine für Kunden gemacht.\nExaminer: Das passt sehr gut zu unserer Firma! Welche Sprachen sprechen Sie?\nStudent: Ich spreche Englisch, etwas Spanisch und ich lerne gerade intensiv Deutsch auf A1/A2-Niveau.\nExaminer: Sehr schön! Haben Sie noch Fragen zu der Arbeit bei uns?\nStudent: Ja, gern! Wie sind denn die Arbeitszeiten von Montag bis Freitag?\nExaminer: Wir arbeiten von 8:30 bis 17:00 Uhr mit einer halben Stunde Mittagspause. Montags haben wir immer eine kleine Teambesprechung.\nStudent: Das klingt prima! Ab wann suchen Sie jemanden für die Stelle?\nExaminer: Ab dem ersten nächsten Monats. Könnten Sie am ersten Juni anfangen?\nStudent: Ja, ab dem ersten Juni habe ich Zeit! Wann bekomme ich von Ihnen eine Antwort?\nExaminer: Wir rufen Sie schon am Freitagvormittag an. Vielen Dank für das nette Gespräch!\nStudent: Ich danke Ihnen! Auf Wiedersehen!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the applicant on the right in the light blue shirt!\nExaminer: Good day and welcome! It is great that you came in for the interview today.\nStudent: Good day, Ms. Müller! Thank you very much for the invitation.\nExaminer: I have your application folder right here on the desk. Tell me briefly: what work have you done so far?\nStudent: I worked for three years in a service office, answering emails and scheduling appointments for customers.\nExaminer: That fits our company very well! Which languages do you speak?\nStudent: I speak English, a little Spanish, and I am currently studying German intensively at A1/A2 level.\nExaminer: Very nice! Do you have any questions about the job with us?\nStudent: Yes, please! What are the working hours from Monday to Friday?\nExaminer: We work from 8:30 AM to 5:00 PM with a half-hour lunch break. On Mondays we always have a short team meeting.\nStudent: That sounds great! When are you looking for someone to start the position?\nExaminer: Starting on the first of next month. Could you start on the first of June?\nStudent: Yes, I am available starting June first! When will I hear back from you?\nExaminer: We will give you a call on Friday morning. Thank you for the pleasant conversation!\nStudent: Thank you! Goodbye!',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-20',
    title: 'ÖSD A1 Satz 20: Urlaub, Wetter & Am Flughafen-Schalter',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Urlaub & Wetter (6 Themenblasen), Camping/Regen/Reisebüro & Am Flughafen einchecken',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction:
          'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 4 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen zu diesen Themen auch Fragen stellen.',
        instructionEn:
          'Situation: Your conversation partner would like to get to know you. Choose 4 topics and say a few sentences about each topic. Your conversation partner can also ask you questions about these topics.',
        promptContent:
          'insgesamt ca. 10 Minuten, max. 25 Punkte\nWählen Sie 4 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Mein Lieblingswetter ist sonnig und warm, ungefähr 24 Grad.',
          'Meine liebste Jahreszeit ist der Frühling, weil alle Blumen blühen.',
          'Im Urlaub fahre ich lieber ans Meer als in die Berge.',
          'Ich habe schon einmal am See Camping gemacht — im Zelt zu schlafen macht Spaß.',
          'Wenn ich weit weg fliege, packe ich meinen Koffer schon zwei Tage vorher.',
        ],
        usefulPhrasesEn: [
          'My favorite weather is sunny and warm, around 24 degrees.',
          'My favorite season is spring because all the flowers bloom.',
          'On vacation I prefer going to the sea rather than to the mountains.',
          'I went camping by the lake once — sleeping in a tent is fun.',
          'When I fly far away, I pack my suitcase two days in advance.',
        ],
        images: [
          {
            id: 'set20_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Urlaub & Wetter)',
            imageUrl: BUILTIN_SET_20_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Lieblingswetter?:\nMein Lieblingswetter ist sonnig mit einem leichten Wind — nicht zu heiß und ohne Regen.\n\n• Jahreszeiten?:\nIch mag den Sommer und den Herbst am liebsten. Im Sommer kann man schwimmen gehen und im Herbst sind die Wälder bunt.\n\n• Meer oder Berge?:\nIm Urlaub fahre ich am liebsten ans Meer, weil ich das Wasser und lange Spaziergänge am Strand liebe.\n\n• Camping?:\nLetzten Juli habe ich mit Freunden drei Tage an einem schönen See gezeltet. Abends haben wir zusammen gekocht.\n\n• Fliegen?:\nWenn ich meine Familie in der Heimat besuche, nehme ich meistens das Flugzeug. Der Flug dauert drei Stunden.\n\n• Ferienzeit?:\nIn meiner Ferienzeit im August möchte ich gern zwei Wochen frei nehmen, viel schlafen und eine neue Stadt entdecken.',
        sampleDialogueOrSpeechEn:
          '• Favorite weather?:\nMy favorite weather is sunny with a light breeze — not too hot and without rain.\n\n• Seasons?:\nI like summer and autumn best. In summer you can go swimming, and in autumn the forests are colorful.\n\n• Sea or mountains?:\nOn vacation I prefer going to the sea because I love the water and long walks on the beach.\n\n• Camping?:\nLast July I camped for three days with friends by a beautiful lake. In the evenings we cooked together.\n\n• Flying?:\nWhen I visit my family back home, I usually take the airplane. The flight takes three hours.\n\n• Holiday time?:\nDuring my vacation in August I would like to take two weeks off, sleep a lot, and explore a new city.',
        durationMinutes: 3,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Über etwas sprechen (Situationen beschreiben)',
        instruction:
          'Situation: Sie bekommen drei Bilder. Wählen Sie ein Bild aus. Sprechen Sie über das Bild:',
        instructionEn:
          'Situation: You receive three pictures. Choose an image. Talk about the image: 1. What do you see? 2. How many people do you see? 3. Where are these people? 4. What are these people doing?',
        promptContent:
          'insgesamt 25 Punkte\nWählen Sie eines der drei Bilder (1, 2 oder 3) aus und sprechen Sie über das Bild anhand der 4 Leitfragen:',
        bulletPoints: [
          'Was sehen Sie?',
          'Wie viele Personen sehen Sie?',
          'Wo sind diese Personen?',
          'Was machen diese Personen?',
        ],
        usefulPhrases: [
          'Ich sehe ein grünes Zelt, zwei Rucksäcke und einen blauen See / Regen und zwei bunte Regenschirme / Urlaubsplakate im Reisebüro.',
          'Auf dem Bild gibt es ein Paar beim Camping / zwei Personen im Regen / eine Reiseberaterin und einen Kunden.',
          'Sie sind auf einem Campingplatz am See / auf einer Straße im Regen / in einem Reisebüro.',
          'Sie bauen ihr Zelt auf / sie gehen mit Schirmen spazieren / er lässt sich für eine Urlaubsreise beraten.',
        ],
        usefulPhrasesEn: [
          'I see a green tent, two backpacks, and a blue lake / rain and two colorful umbrellas / travel posters in the travel agency.',
          'In the picture there are a couple camping / two people in the rain / a travel agent and a customer.',
          'They are at a campsite by the lake / on a street in the rain / in a travel agency.',
          'They are pitching their tent / walking with umbrellas / he is getting advice for a holiday trip.',
        ],
        images: [
          {
            id: 'set20_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_20_PHOTOS.bild1,
          },
          {
            id: 'set20_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_20_PHOTOS.bild2,
          },
          {
            id: 'set20_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_20_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Camping am See):\n1. Was sehen Sie? Ich sehe einen blauen See, grüne Berge und Tannenbäume, ein grünes Zelt, zwei Wanderrucksäcke (blau und grün) und einen kleinen Tisch mit Tassen.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links kniet eine lächelnde Frau in einer orangen Jacke und rechts steht ein Mann in einer blauen Fleecejacke.\n3. Wo sind diese Personen? Sie sind draußen auf einem sonnigen Campingplatz direkt an einem Bergsee.\n4. Was machen diese Personen? Sie bauen zusammen ihr grünes Zelt für den Urlaub auf.\n\nBild 2 (Spaziergang im Regen):\n1. Was sehen Sie? Ich sehe graue Wolken, Regentropfen, Häuser und zwei große Regenschirme — einen roten und einen grünen.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links eine Frau in einer gelben Jacke und rechts einen Mann in einer blauen Jacke.\n3. Wo sind diese Personen? Sie sind draußen auf einer Straße in der Stadt.\n4. Was machen diese Personen? Es regnet stark, deshalb halten beide einen Regenschirm auf und gehen zusammen spazieren.\n\nBild 3 (Im Reisebüro):\n1. Was sehen Sie? Ich sehe zwei Urlaubsplakate mit Bergen und Meer an der Wand, eine Theke und Prospekte.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links eine Beraterin in einer blauen Jacke und rechts einen Kunden im roten Pullover.\n3. Wo sind diese Personen? Sie sind in einem Reisebüro.\n4. Was machen diese Personen? Der Kunde möchte eine Urlaubsreise buchen und spricht mit der Mitarbeiterin über schöne Reiseziele.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (Camping by the Lake):\n1. What do you see? I see a blue lake, green mountains and pine trees, a green tent, two hiking backpacks (blue and green), and a small table with mugs.\n2. How many people do you see? I see two people: on the left a smiling woman in an orange jacket kneeling, and on the right a man in a navy fleece jacket.\n3. Where are these people? They are outdoors at a sunny campsite right beside an alpine lake.\n4. What are these people doing? They are pitching their green camping tent together for their holiday.\n\nPicture 2 (Walking in the Rain):\n1. What do you see? I see gray clouds, raindrops, houses, and two large umbrellas — one red and one teal.\n2. How many people do you see? I see two people: on the left a woman in a yellow jacket and on the right a man in a blue jacket.\n3. Where are these people? They are outdoors on a city street.\n4. What are these people doing? It is raining heavily, so both are holding umbrellas and walking together.\n\nPicture 3 (At the Travel Agency):\n1. What do you see? I see two vacation posters of mountains and the sea on the wall, a desk, and brochures.\n2. How many people do you see? I see two people: on the left a travel agent in a blue jacket and on the right a male customer in a red sweater.\n3. Where are these people? They are inside a travel agency.\n4. What are these people doing? The customer wants to book a vacation and is talking with the agent about destinations.',
        durationMinutes: 4,
      },
      {
        teilNumber: 3,
        title: 'Aufgabe 3 | Miteinander sprechen (in Alltagssituationen sprechen)',
        instruction:
          'Situation: Sie sind nun in der Situation des gewählten Bildes. Spielen Sie diese Situation mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner.',
        instructionEn:
          'Situation: You are now in the situation of the chosen picture. Act out this situation with your conversation partner.',
        promptContent:
          'insgesamt 25 Punkte\nSpielen Sie diese Situation gemeinsam mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner.',
        bulletPoints: [],
        usefulPhrases: [
          'Guten Tag! Ich möchte gern für meinen Flug nach Frankfurt einchecken.',
          'Hier sind mein Reisepass und mein Flugticket.',
          'Haben Sie einen Fensterplatz für mich frei?',
          'Ich möchte diesen blauen Koffer als Gepäck aufgeben.',
          'Wann beginnt das Boarding und welches Gate ist es?',
        ],
        usefulPhrasesEn: [
          'Good day! I would like to check in for my flight to Frankfurt.',
          'Here are my passport and my flight ticket.',
          'Do you have a window seat available for me?',
          'I would like to check in this blue suitcase as luggage.',
          'When does boarding start and which gate is it?',
        ],
        images: [
          {
            id: 'set20_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Flughafen Check-in)',
            imageUrl: BUILTIN_SET_20_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte die Reisende rechts mit dem blauen Koffer sein!\nExaminer: Guten Tag! Willkommen am Check-in-Schalter C34. Wohin fliegen Sie heute?\nStudent: Guten Tag! Ich fliege nach Frankfurt und möchte bitte einchecken.\nExaminer: Sehr gerne! Darf ich bitte Ihren Reisepass und Ihre Buchungsnummer sehen?\nStudent: Ja, natürlich! Hier ist mein Reisepass. Mein Flug geht um 14:20 Uhr.\nExaminer: Vielen Dank! Haben Sie diesen blauen Koffer zum Aufgeben und bleiben die zwei Rucksäcke als Handgepäck bei Ihnen?\nStudent: Genau, den großen Koffer möchte ich aufgeben. Die zwei Rucksäcke nehme ich mit in die Kabine.\nExaminer: In Ordnung, der Koffer wiegt 18 Kilogramm — das ist perfekt. Möchten Sie lieber am Fenster oder am Gang sitzen?\nStudent: Gern am Fenster, wenn noch ein Platz frei ist!\nExaminer: Ja, Platz 14A am Fenster ist noch frei. Hier sind Ihr Pass und Ihre Bordkarte.\nStudent: Vielen Dank! Von welchem Gate fliegt die Maschine ab und wann beginnt das Einsteigen?\nExaminer: Abflug ist an Gate B12 und das Boarding beginnt um 13:45 Uhr. Ich wünsche Ihnen einen angenehmen Flug!\nStudent: Danke schön! Einen schönen Tag noch!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the traveler on the right with the blue suitcase!\nExaminer: Good day! Welcome to check-in desk C34. Where are you flying today?\nStudent: Good day! I am flying to Frankfurt and would like to check in, please.\nExaminer: Certainly! May I see your passport and booking reference, please?\nStudent: Yes, of course! Here is my passport. My flight departs at 2:20 PM.\nExaminer: Thank you! Are you checking in this blue suitcase and keeping the two backpacks with you as carry-on luggage?\nStudent: Exactly, I would like to check the large suitcase. I will take the two backpacks into the cabin.\nExaminer: All right, the suitcase weighs 18 kilograms — that is perfect. Would you prefer a window or an aisle seat?\nStudent: A window seat please, if one is still free!\nExaminer: Yes, seat 14A by the window is still available. Here are your passport and boarding pass.\nStudent: Thank you! Which gate does the plane depart from and when does boarding start?\nExaminer: Departure is from Gate B12 and boarding begins at 1:45 PM. Have a pleasant flight!\nStudent: Thank you very much! Have a nice day!',
        durationMinutes: 3,
      },
    ],
  },
];
