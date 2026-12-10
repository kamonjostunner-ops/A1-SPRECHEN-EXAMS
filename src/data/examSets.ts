import {
  BUILTIN_SET_2_PHOTOS,
  BUILTIN_SET_3_PHOTOS,
  BUILTIN_SET_4_PHOTOS,
  BUILTIN_SET_5_PHOTOS,
  BUILTIN_SET_6_PHOTOS,
  BUILTIN_SET_7_PHOTOS,
  BUILTIN_SET_8_PHOTOS,
  BUILTIN_SET_9_PHOTOS,
  BUILTIN_SET_10_PHOTOS,
} from '../services/osdVisualEngine';
import { ExamSet } from '../types/exam';
import { OSD_EXAM_SETS_11_TO_20 } from './examSetsExtra';

/**
 * 20 Official ÖSD Zertifikat A1 Sprechen Exam Sets (OSD-A1-SP-01 to OSD-A1-SP-20)
 * Each set follows Set 1's exact A4 structure with unique Aufgabe 1 bubbles, 4:3 picture cards,
 * separate Question Sheets, and bilingual Model Solutions & Roleplay Dialogues.
 */
export const OSD_EXAM_SETS: ExamSet[] = [
  {
    serialNumber: 'OSD-A1-SP-01',
    title: 'ÖSD A1 Satz 1: Sich vorstellen, Situationen beschreiben & Im Kleidungsgeschäft',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Kennenlernen (6 Themenblasen), 3 Bildsituationen beschreiben & Sakko-Kauf im Geschäft',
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
          'Mein Heimatland ist ... / Ich wurde in ... geboren.',
          'Am Morgen stehe ich um sieben Uhr auf.',
          'In meiner Freizeit lese ich Bücher und gehe gern spazieren.',
          'Ich lerne seit zwei Monaten Deutsch in einem Sprachkurs.',
          'Ich trinke gern Mineralwasser und Obstsaft. Mein Lieblingsgetränk ist Minztee.',
          'Meine besten Freunde treffe ich oft am Wochenende.',
        ],
        usefulPhrasesEn: [
          'My home country is ... / I was born in ...',
          'In the morning I get up at seven o’clock.',
          'In my free time I read books and like going for walks.',
          'I have been learning German for two months in a language course.',
          'I like drinking mineral water and fruit juice. My favorite drink is mint tea.',
          'I often meet my best friends on the weekend.',
        ],
        images: [
          {
            id: 'aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Sich vorstellen)',
            imageUrl: '/assets/osd/aufgabe1_bubbles.jpg',
          },
        ],
        sampleDialogueOrSpeech:
          '• Heimatland?:\nMein Heimatland ist Montenegro. Ich wurde in Podgorica geboren und lebe mit meiner Familie in Montenegro.\n\n• Am Morgen ...:\nAm Morgen stehe ich um sieben Uhr auf. Ich trinke Kaffee und esse Brot mit Käse. Danach gehe ich in die Stadt einkaufen.\n\n• Freizeit?:\nIn meiner Freizeit lese ich Bücher, gehe gern spazieren und sehe Filme oder Serien.\n\n• Freunde?:\nMeine besten Freunde heißen Marko und Jelena. Am Wochenende treffen wir uns im Café oder gehen gemeinsam ins Kino.\n\n• Ich lerne ...:\nIch lerne seit zwei Monaten Deutsch in einem Sprachkurs in Podgorica, weil ich gut Deutsch sprechen möchte.\n\n• Ich trinke gern ...:\nIch trinke gern Mineralwasser und Obstsaft. Ich mag auch Tee und Milch, aber ich trinke keinen Alkohol. Mein Lieblingsgetränk ist Minztee.',
        sampleDialogueOrSpeechEn:
          '• Home country?:\nMy home country is Montenegro. I was born in Podgorica and I live with my family in Montenegro.\n\n• In the morning ...:\nIn the morning I get up at seven o’clock. I drink coffee and eat bread with cheese. Afterward I go shopping in the city.\n\n• Free time?:\nIn my free time I read books, like going for walks, and watch movies or series.\n\n• Friends?:\nMy best friends are named Marko and Jelena. On weekends we meet at a café or go to the cinema together.\n\n• I am learning ...:\nI have been learning German for two months in a language course in Podgorica because I would like to speak German well.\n\n• I like to drink ...:\nI like to drink mineral water and fruit juice. I also like tea and milk, but I do not drink alcohol. My favorite drink is mint tea.',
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
          'Ich sehe zwei Frauen / einen Mann und eine Frau / vier Personen.',
          'Die Frau links trägt eine weiße Bluse und einen dunklen Rock.',
          'Sie sind in einem Kleidungsgeschäft / in ihrer Wohnung / in einem großen Garten.',
          'Sie sprechen vielleicht über das Kleid / packen ihre Sachen ein / grillen zusammen.',
        ],
        usefulPhrasesEn: [
          'I see two women / a man and a woman / four people.',
          'The woman on the left is wearing a white blouse and a dark skirt.',
          'They are in a clothing store / in their apartment / in a large garden.',
          'They are perhaps talking about the dress / packing their things / barbecuing together.',
        ],
        images: [
          {
            id: 'aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: '/assets/osd/aufgabe2_bild1.jpg',
          },
          {
            id: 'aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: '/assets/osd/aufgabe2_bild2.jpg',
          },
          {
            id: 'aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: '/assets/osd/aufgabe2_bild3.jpg',
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Kleidungsgeschäft):\n1. Was sehen Sie? Ich sehe auf dem Bild zwei Frauen, viele Kleider auf Kleiderbügeln und ein hellblaues Kleid.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Frauen. Die Frau links ist klein, älter und schlank. Sie trägt eine weiße Bluse und einen dunklen Rock, hat kurze schwarze Locken mit einem Haarband und trägt Ohrringe. Die Frau rechts ist größer, jünger und auch schlank. Sie trägt einen gelben Pullover über einer weißen Bluse mit Kragen.\n3. Wo sind diese Personen? Sie sind in einem Kleidungsgeschäft (oder in einer Boutique).\n4. Was machen diese Personen? Sie sprechen vielleicht über das blaue Kleid. Die Frau links ist vielleicht die Verkäuferin und die Kundin rechts möchte das Kleid kaufen. Sie sprechen sicher über die Größe, die Farbe oder den Preis.\n\nBild 2 (Umzug / Wohnung):\n1. Was sehen Sie? Ich sehe auf dem Bild zwei Personen, viele Umzugskartons, einen zusammengerollten Teppich, eine grüne Pflanze und eine Leiter.\n2. Wie viele Personen sehen Sie? Ich sehe einen Mann und eine Frau. Der Mann ist groß, jung und schlank; er trägt ein kariertes Hemd und eine dunkelblaue Hose, hat kurze schwarze Haare und trägt einen großen Karton. Die Frau ist auch jung und schlank, trägt ein kariertes Hemd und eine weiße Hose, hat lange blonde Haare und hält etwas in der Hand.\n3. Wo sind diese Personen? Sie sind zu Hause in ihrer Wohnung.\n4. Was machen diese Personen? Sie möchten vielleicht umziehen und packen ihre Sachen gemeinsam in Kartons ein.\n\nBild 3 (Grillen im Garten):\n1. Was sehen Sie? Ich sehe auf dem Bild vier Personen, einen runden Grill und einen grünen Garten.\n2. Wie viele Personen sehen Sie? Ich sehe vier Personen. Vorne links steht eine junge, schlanke Frau in einer blauen Bluse; sie hat rote, zusammengebundene Haare, trägt Ohrringe und hält einen Teller in der Hand. Vorne rechts steht ein älterer Mann mit kurzen grauen Haaren, einem grauen Bart, einem gelben Hemd und einer karierten Schürze; er hält eine Grillzange in der Hand. Im Hintergrund sitzen noch zwei weitere Personen.\n3. Wo sind diese Personen? Sie sind draußen in einem großen Garten.\n4. Was machen diese Personen? Sie grillen zusammen am Wochenende. Der Mann steht am Grill und gibt der Frau ein Stück Fleisch auf den Teller.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (Clothing Store):\n1. What do you see? In the picture I see two women, many dresses on hangers, and a light blue dress.\n2. How many people do you see? I see two women. The woman on the left is short, older, and slim. She wears a white blouse and a dark skirt, has short black curly hair with a headband, and wears earrings. The woman on the right is taller, younger, and also slim; she wears a yellow sweater over a white collared blouse.\n3. Where are these people? They are in a clothing store (or in a boutique).\n4. What are these people doing? They are talking about the blue dress. The woman on the left is perhaps the saleswoman and the customer on the right wants to buy the dress. They are probably talking about the size, color, or price.\n\nPicture 2 (Moving / Apartment):\n1. What do you see? In the picture I see two people, many moving boxes, a rolled-up rug, a green plant, and a ladder.\n2. How many people do you see? I see a man and a woman. The man is tall, young, and slim; he wears a plaid shirt and dark blue pants, has short black hair, and carries a large box. The woman is also young and slim, wears a plaid shirt and white pants, has long blonde hair, and holds something in her hand.\n3. Where are these people? They are at home in their apartment.\n4. What are these people doing? They are probably moving house and are packing their belongings together into cardboard boxes.\n\nPicture 3 (Barbecue in the Garden):\n1. What do you see? In the picture I see four people, a round barbecue grill, and a green garden.\n2. How many people do you see? I see four people. In the front left stands a young, slim woman in a blue blouse; she has tied-back red hair, wears earrings, and holds a plate. In the front right stands an older man with short gray hair, a gray beard, a yellow shirt, and a checkered apron; he holds grill tongs. Two more people sit in the background.\n3. Where are these people? They are outdoors in a large garden.\n4. What are these people doing? They are barbecuing together on the weekend. The man stands at the grill and puts a piece of meat onto the woman’s plate.',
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
          'Guten Tag, ich möchte gerne dieses Sakko kaufen. Wie viel kostet es?',
          'Haben Sie es auch in einer anderen Farbe?',
          'Ich brauche die Größe 36. Haben Sie diese Größe?',
          'Ich möchte mit meiner Kreditkarte zahlen. Geht das?',
          'Danke. Auf Wiedersehen.',
        ],
        usefulPhrasesEn: [
          'Good day, I would like to buy this jacket. How much does it cost?',
          'Do you also have it in another color?',
          'I need size 36. Do you have this size?',
          'I would like to pay with my credit card. Is that possible?',
          'Thank you. Goodbye.',
        ],
        images: [
          {
            id: 'aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation',
            imageUrl: '/assets/osd/aufgabe3_rollenspiel.jpg',
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte die Kundin rechts sein!\nExaminer: Guten Tag, wie kann ich Ihnen helfen?\nStudent: Guten Tag, ich möchte gerne dieses Sakko kaufen. Wie viel kostet es?\nExaminer: Das Sakko kostet 120 Euro.\nStudent: In Ordnung. Haben Sie es auch in einer anderen Farbe?\nExaminer: Ja, welche Farbe möchten Sie?\nStudent: Ich möchte ein schwarzes Sakko. Haben Sie das?\nExaminer: Ja, diese Farbe haben wir. Welche Größe brauchen Sie denn?\nStudent: Ich brauche die Größe 36. Haben Sie diese Größe da?\nExaminer: Leider nicht. Wir können Ihnen aber dieses Sakko in Größe 36 bestellen lassen. Können Sie bis Freitag warten?\nStudent: In Ordnung, ich warte gern.\nExaminer: Können Sie mir bitte Ihren Namen sagen?\nStudent: Maria Müller.\nExaminer: Können Sie Ihren Namen bitte buchstabieren?\nStudent: M-A-R-I-A M-Ü-L-L-E-R.\nExaminer: Vielen Dank. Können Sie mir auch Ihre Handynummer geben?\nStudent: Meine Nummer ist 0049 152 4963.\nExaminer: Vielen Dank. Also, wir rufen Sie am kommenden Freitag an und dann können Sie das Sakko abholen.\nStudent: Vielen Dank!\nExaminer: Wie möchten Sie das Sakko bezahlen?\nStudent: Ich möchte gern mit meiner Kreditkarte zahlen. Geht das?\nExaminer: Ja, natürlich, mit Kreditkarte geht das problemlos. Brauchen Sie sonst noch etwas?\nStudent: Nein, danke. Das war alles.\nExaminer: In Ordnung. Wir rufen Sie dann am Freitag an.\nStudent: Danke schön. Auf Wiedersehen!\nExaminer: Auf Wiedersehen!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the customer on the right!\nExaminer: Good day, how can I help you?\nStudent: Good day, I would like to buy this blazer. How much does it cost?\nExaminer: The blazer costs 120 euros.\nStudent: All right. Do you also have it in another color?\nExaminer: Yes, which color would you like?\nStudent: I would like a black blazer. Do you have that?\nExaminer: Yes, we have that color. What size do you need?\nStudent: I need size 36. Do you have that size in stock?\nExaminer: Unfortunately not. However, we can order this blazer in size 36 for you. Can you wait until Friday?\nStudent: All right, I will gladly wait.\nExaminer: Could you please tell me your name?\nStudent: Maria Müller.\nExaminer: Could you please spell your name?\nStudent: M-A-R-I-A M-Ü-L-L-E-R.\nExaminer: Thank you very much. Could you also give me your mobile phone number?\nStudent: My number is 0049 152 4963.\nExaminer: Thank you very much. So, we will call you this coming Friday and then you can pick up the blazer.\nStudent: Thank you very much!\nExaminer: How would you like to pay for the blazer?\nStudent: I would like to pay with my credit card. Is that possible?\nExaminer: Yes, of course, paying by credit card is no problem. Do you need anything else?\nStudent: No, thank you. That was everything.\nExaminer: All right. We will call you on Friday then.\nStudent: Thank you very much. Goodbye!\nExaminer: Goodbye!',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-02',
    title: 'ÖSD A1 Satz 2: Schüler, Unterwegs, Obstladen & Im Café bestellen',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Beruf & Sprachen (6 Themenblasen), Schüler/Straßenkarte/Obstladen & Im Café bestellen',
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
          'Ich heiße ... / Mein Familienname ist ...',
          'Ich wohne jetzt in Wien in der Nähe vom Zentrum.',
          'Ich spreche Arabisch, Englisch und ein bisschen Deutsch.',
          'Von Beruf bin ich Techniker / Lehrerin und arbeite im Büro.',
          'Am Wochenende besuche ich Freunde oder koche zu Hause.',
        ],
        usefulPhrasesEn: [
          'My name is ... / My surname is ...',
          'I live in Vienna now near the city center.',
          'I speak Arabic, English, and a little German.',
          'By profession I am a technician / teacher and work in an office.',
          'On the weekend I visit friends or cook at home.',
        ],
        images: [
          {
            id: 'set2_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Sich vorstellen)',
            imageUrl: BUILTIN_SET_2_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Name?:\nMein Name ist Lukas Weber. Ich komme aus Österreich, aber meine Eltern leben in Graz.\n\n• Wohnort?:\nIch wohne seit einem Jahr in Wien. Meine Wohnung ist klein, aber sehr hell und ruhig.\n\n• Sprachen?:\nMeine Muttersprache ist Deutsch, und ich lerne jetzt Englisch und Spanisch. In der Arbeit brauche ich oft Englisch.\n\n• Mein Beruf ...:\nVon Beruf bin ich Informatiker. Ich arbeite von Montag bis Freitag von neun bis siebzehn Uhr in einer Firma.\n\n• Am Wochenende ...:\nAm Wochenende schlafe ich lange. Am Samstag kaufe ich ein und am Sonntag treffe ich meine Freunde im Café.\n\n• Familie?:\nIch bin ledig und habe eine Schwester. Sie heißt Hannah, ist 24 Jahre alt und studiert Medizin.',
        sampleDialogueOrSpeechEn:
          '• Name?:\nMy name is Lukas Weber. I come from Austria, but my parents live in Graz.\n\n• Place of residence?:\nI have been living in Vienna for one year. My apartment is small, but very bright and quiet.\n\n• Languages?:\nMy native language is German, and I am now learning English and Spanish. At work I often need English.\n\n• My profession ...:\nBy profession I am an IT specialist. I work from Monday to Friday from nine to five at a company.\n\n• On the weekend ...:\nOn the weekend I sleep late. On Saturday I go shopping and on Sunday I meet my friends at the café.\n\n• Family?:\nI am single and have one sister. Her name is Hannah, she is 24 years old and studies medicine.',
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
          'Ich sehe zwei junge Männer mit Büchern / eine Straße und ein Auto / einen Obstladen.',
          'Er trägt ein graues gestreiftes Hemd und hält eine Straßenkarte in der Hand.',
          'Sie sind auf einer Straße / in einem Obstladen.',
          'Sie sprechen vielleicht über die Schule, den Weg oder Obst und Preise.',
        ],
        usefulPhrasesEn: [
          'I see two young men with books / a street and a car / a fruit shop.',
          'He is wearing a gray striped shirt and holding a street map in his hand.',
          'They are on a street / in a fruit shop.',
          'They are perhaps talking about school, directions, or fruit and prices.',
        ],
        images: [
          {
            id: 'set2_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_2_PHOTOS.bild1,
          },
          {
            id: 'set2_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_2_PHOTOS.bild2,
          },
          {
            id: 'set2_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_2_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Zwei Schüler auf dem Weg):\n1. Was sehen Sie? Ich sehe auf dem Bild zwei junge Männer, zwei Wege, viele Bäume und ein Haus.\n2. Wie viele Personen sehen Sie? Ich sehe zwei junge Männer. Der Mann rechts ist groß, jung und schlank. Er hat kurze braune Haare. Er trägt ein graues T-Shirt, eine Jeans und einen Rucksack. Er hält etwas in der Hand, vielleicht Bücher oder Hefte. Der Mann links ist auch groß, jung und schlank. Er hat kurze schwarze Haare. Er trägt ein braunes T-Shirt, eine Jeans und einen Rucksack. Er hält auch Bücher oder Hefte in der Hand.\n3. Wo sind diese Personen? Sie sind auf einer Straße (oder auf einem Weg im Park).\n4. Was machen diese Personen? Sie sprechen vielleicht über die Schule oder Hausaufgaben. Sie sind Schüler. Sie möchten vielleicht nach Hause gehen.\n\nBild 2 (Mit Straßenkarte am Auto):\n1. Was sehen Sie? Ich sehe auf dem Bild zwei Personen, eine Straße und ein Auto.\n2. Wie viele Personen sehen Sie? Ich sehe einen Mann und eine Frau. Er ist groß, schlank und jung. Er hat kurze braune Haare. Er trägt ein graues gestreiftes Hemd und eine Jeans. Er hält eine Straßenkarte in der Hand. Sie ist klein, schlank und auch jung. Sie hat kurze schwarze Haare. Sie trägt eine schwarze Jacke, einen lila Pullover und eine Jeans.\n3. Wo sind diese Personen? Sie sind auf einer Straße.\n4. Was machen diese Personen? Sie sprechen vielleicht über den Weg, schauen auf die Straßenkarte und suchen die richtige Richtung.\n\nBild 3 (Im Obstladen):\n1. Was sehen Sie? Ich sehe auf dem Bild zwei Personen, einen Obstladen, viel Obst und Gemüse, eine Tür, eine Waage, ein Regal und eine Theke.\n2. Wie viele Personen sehen Sie? Ich sehe einen Mann und eine Frau. Er ist jung, groß und schlank. Er hat braune Haare. Er trägt ein blaues Hemd, einen Gürtel und eine Jeans. Er hält etwas in der Hand, vielleicht Geld. Sie ist klein, jung und schlank. Sie hat kurze braune Haare. Sie trägt eine hellgrüne Jacke, eine weiße Bluse und eine schwarze Hose. Sie trägt auch Ohrringe. Sie hält eine weiße Tasche und auch Geld in der Hand.\n3. Wo sind diese Personen? Sie sind in einem Obstladen.\n4. Was machen diese Personen? Sie sprechen vielleicht über Obst, Gemüse, Preise oder die Qualität. Er ist Verkäufer und sie ist eine Kundin. Sie möchte vielleicht Obst kaufen. Er verkauft Obst und Gemüse.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (Two Students Outdoors):\n1. What do you see? In the picture I see two young men, two paths, many trees, and a house.\n2. How many people do you see? I see two young men. The man on the right is tall, young, and slim. He has short brown hair and wears a gray T-shirt, jeans, and a backpack, holding books or notebooks in his hand. The man on the left is also tall, young, and slim with short black hair, wearing a brown T-shirt, jeans, and a backpack, and also holding books or notebooks.\n3. Where are these people? They are on a street (or on a park walkway).\n4. What are these people doing? They are perhaps talking about school or homework. They are students and may want to go home.\n\nPicture 2 (Road Map by the Car):\n1. What do you see? In the picture I see two people, a road, and a car.\n2. How many people do you see? I see a man and a woman. He is tall, slim, and young with short brown hair, wearing a gray striped shirt and jeans, holding a road map in his hand. She is short, slim, and also young with short black hair, wearing a black vest, a purple sweater, and jeans.\n3. Where are these people? They are on a road.\n4. What are these people doing? They are perhaps talking about directions and checking the road map together.\n\nPicture 3 (At the Fruit & Vegetable Shop):\n1. What do you see? In the picture I see two people, a fruit shop, lots of fruit and vegetables, a door, a scale, a shelf, and a counter.\n2. How many people do you see? I see a man and a woman. He is young, tall, and slim with brown hair, wearing a blue shirt, belt, and jeans, holding money in his hand. She is short, young, and slim with short brown hair, wearing a light green jacket, white blouse, black pants, and earrings, holding a white bag and money.\n3. Where are these people? They are in a fruit shop.\n4. What are these people doing? They are perhaps talking about fruit, vegetables, prices, or quality. He is a seller and she is a customer buying fruit and vegetables.',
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
          'Guten Tag! Ich hätte gern einen Cappuccino und ein Croissant.',
          'Haben Sie heute auch Apfelkuchen?',
          'Möchten Sie das hier essen oder mitnehmen?',
          'Wie viel kostet alles zusammen?',
          'Kann ich bitte bar oder mit Karte bezahlen?',
        ],
        usefulPhrasesEn: [
          'Good day! I would like a cappuccino and a croissant, please.',
          'Do you also have apple cake today?',
          'Would you like to eat that here or take it to go?',
          'How much does everything cost together?',
          'Can I please pay in cash or by card?',
        ],
        images: [
          {
            id: 'set2_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Im Café)',
            imageUrl: BUILTIN_SET_2_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte die Kundin rechts sein!\nExaminer: Guten Tag, herzlich willkommen im Café! Was darf ich Ihnen bringen?\nStudent: Guten Tag! Ich hätte gern einen großen Cappuccino, bitte.\nExaminer: Sehr gerne. Möchten Sie auch etwas essen? Wir haben frische Croissants und Obstkuchen.\nStudent: Ja, gern! Wie viel kostet ein Stück Apfelkuchen?\nExaminer: Das Stück Apfelkuchen kostet 3,50 Euro und der Cappuccino kostet 3,80 Euro.\nStudent: In Ordnung, dann nehme ich bitte ein Stück Apfelkuchen und ein Croissant für meine Freundin.\nExaminer: Möchten Sie hier im Café sitzen oder alles mitnehmen?\nStudent: Ich möchte gerne hier sitzen. Haben Sie einen Tisch am Fenster frei?\nExaminer: Ja, dort hinten links ist ein schöner Tisch frei. Möchten Sie Zucker oder Zimt zum Kaffee?\nStudent: Ein bisschen Zucker, bitte. Wie viel macht alles zusammen?\nExaminer: Das sind insgesamt 9 Euro und 50 Cent.\nStudent: Kann ich bitte mit Karte zahlen?\nExaminer: Ja, natürlich, das geht problemlos. Auf welchen Namen soll ich die Bestellung notieren?\nStudent: Auf den Namen Lena Braun.\nExaminer: Können Sie Braun bitte kurz buchstabieren?\nStudent: B-R-A-U-N.\nExaminer: Vielen Dank, Frau Braun! Hier ist Ihr Kassenbon. Nehmen Sie Platz, ich bringe alles gleich an Ihren Tisch.\nStudent: Danke schön! Das ist sehr nett.\nExaminer: Bitte sehr und guten Appetit!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the customer on the right!\nExaminer: Good day, welcome to the café! What can I get for you?\nStudent: Good day! I would like a large cappuccino, please.\nExaminer: With pleasure. Would you also like something to eat? We have fresh croissants and fruit cake.\nStudent: Yes, please! How much does a piece of apple cake cost?\nExaminer: The piece of apple cake costs 3.50 euros and the cappuccino costs 3.80 euros.\nStudent: All right, then I will take a piece of apple cake and a croissant for my friend, please.\nExaminer: Would you like to sit here in the café or take everything to go?\nStudent: I would like to sit here. Do you have a free table by the window?\nExaminer: Yes, over there in the back left is a nice free table. Would you like sugar or cinnamon for your coffee?\nStudent: A little sugar, please. How much does everything cost altogether?\nExaminer: That comes to 9 euros and 50 cents in total.\nStudent: Can I pay by card, please?\nExaminer: Yes, of course, no problem. Under which name should I note the order?\nStudent: Under the name Lena Braun.\nExaminer: Could you briefly spell Braun, please?\nStudent: B-R-A-U-N.\nExaminer: Thank you very much, Ms. Braun! Here is your receipt. Please have a seat, I will bring everything to your table right away.\nStudent: Thank you very much! That is very kind.\nExaminer: You are welcome and enjoy your meal!',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-03',
    title: 'ÖSD A1 Satz 3: Freizeit, Sport, Einkaufen & In der Arztpraxis',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Hobbys & Essen (6 Themenblasen), Familie/Supermarkt/Grillen & Beim Kinderarzt',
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
          'Ich bin ... Jahre alt und mein Geburtstag ist im Mai.',
          'Meine Hobbys sind Schwimmen, Radfahren und Fotografieren.',
          'Meine Wohnung hat drei Zimmer, eine Küche und einen Balkon.',
          'Ich esse am liebsten Gemüsesuppe und frisches Brot.',
          'Im Urlaub fahre ich gern ans Meer oder in die Berge.',
        ],
        usefulPhrasesEn: [
          'I am ... years old and my birthday is in May.',
          'My hobbies are swimming, cycling, and photography.',
          'My apartment has three rooms, a kitchen, and a balcony.',
          'I like eating vegetable soup and fresh bread best.',
          'On vacation I like going to the sea or to the mountains.',
        ],
        images: [
          {
            id: 'set3_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Sich vorstellen)',
            imageUrl: BUILTIN_SET_3_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Alter?:\nIch bin achtundzwanzig Jahre alt. Mein Geburtstag ist am zehnten April.\n\n• Hobbys?:\nIn meiner Freizeit treibe ich gern Sport. Ich jogge dreimal pro Woche im Park und spiele am Sonntag Fußball.\n\n• Meine Wohnung ...:\nMeine Wohnung liegt im zweiten Stock und hat zwei Zimmer, ein Bad und einen kleinen Balkon mit Blumen.\n\n• Lieblingsessen?:\nMein Lieblingsessen ist Fisch mit Kartoffeln und grünem Salat. Am Abend esse ich aber oft nur Brot mit Käse.\n\n• Musik?:\nIch höre jeden Tag beim Kochen oder im Bus Musik. Ich mag ruhige Popmusik und manchmal klassische Musik.\n\n• Urlaub?:\nIm Sommer mache ich zwei Wochen Urlaub mit meiner Familie. Wir fahren gern mit dem Zug ans Meer.',
        sampleDialogueOrSpeechEn:
          '• Age?:\nI am twenty-eight years old. My birthday is on the tenth of April.\n\n• Hobbies?:\nIn my free time I like doing sports. I jog three times a week in the park and play soccer on Sunday.\n\n• My apartment ...:\nMy apartment is on the second floor and has two rooms, a bathroom, and a small balcony with flowers.\n\n• Favorite food?:\nMy favorite food is fish with potatoes and green salad. In the evening, however, I often just eat bread with cheese.\n\n• Music?:\nI listen to music every day while cooking or on the bus. I like calm pop music and sometimes classical music.\n\n• Vacation?:\nIn summer I take two weeks of vacation with my family. We like traveling to the sea by train.',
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
          'Ich sehe eine Familie mit Kinderwagen / ein Paar mit Einkaufswagen / zwei Personen beim Grillen.',
          'Die Frau trägt ein rosa Kleid / einen braunen Pullover / ein helles Top.',
          'Sie sind auf einem Weg im Park / im Supermarkt / draußen auf einer Wiese.',
          'Sie gehen spazieren / kaufen Obst und Gemüse ein / grillen zusammen Fleisch und Gemüse.',
        ],
        usefulPhrasesEn: [
          'I see a family with a stroller / a couple with a shopping cart / two people barbecuing.',
          'The woman is wearing a pink dress / a brown sweater / a light-colored top.',
          'They are on a path in the park / in the supermarket / outdoors on a meadow.',
          'They are going for a walk / shopping for fruit and vegetables / barbecuing meat and vegetables together.',
        ],
        images: [
          {
            id: 'set3_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_3_PHOTOS.bild1,
          },
          {
            id: 'set3_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_3_PHOTOS.bild2,
          },
          {
            id: 'set3_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_3_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Spaziergang im Park mit Kinderwagen):\n1. Was sehen Sie? Ich sehe einen breiten Parkweg, grüne Bäume, blauen Himmel, zwei Kaffeebecher und einen blauen Kinderwagen.\n2. Wie viele Personen sehen Sie? Ich sehe drei Personen: eine Frau in einem rosa Kleid, einen Mann in einem karierten Hemd und ein kleines Kind im Kinderwagen.\n3. Wo sind diese Personen? Sie sind draußen in einem hellen Park.\n4. Was machen diese Personen? Die Eltern schieben den Kinderwagen, trinken Kaffee, lächeln und machen zusammen einen Spaziergang.\n\nBild 2 (Im Supermarkt einkaufen):\n1. Was sehen Sie? Ich sehe viele Regale mit Gemüse, Salat, Tomaten, frischen Orangen, Birnen, einer Waage und einem Einkaufswagen.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links steht ein Mann mit Bart im grauen Pullover und Jeans am Einkaufswagen, und rechts eine lächelnde Frau im braunen Pullover und hellen Jeans.\n3. Wo sind diese Personen? Sie sind in der Obst- und Gemüseabteilung von einem Supermarkt.\n4. Was machen diese Personen? Sie kaufen zusammen Lebensmittel ein. Die Frau schaut auf eine Packung in ihrer Hand und der Mann schiebt den Einkaufswagen.\n\nBild 3 (Grillen im Park):\n1. Was sehen Sie? Ich sehe einen schwarzen Grill mit Würstchen, einen silbernen Topf, grüne Bäume und im Hintergrund eine rote Picknickdecke.\n2. Wie viele Personen sehen Sie? Vorne stehen zwei Personen: ein Mann mit Brille, kariertem Hemd und grüner Schürze und eine Frau im hellen Top. Hinten gehen zwei weitere Personen.\n3. Wo sind diese Personen? Sie sind draußen im Sommer in einem Park oder Garten.\n4. Was machen diese Personen? Sie grillen zusammen am Wochenende, lachen und bereiten das Essen vor.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (Family Walk with Stroller):\n1. What do you see? I see a wide park path, green trees, a bright sky, two coffee cups, and a blue stroller.\n2. How many people do you see? I see three people: a woman in a pink dress, a man in a plaid shirt, and a small child sitting in the stroller.\n3. Where are these people? They are outdoors in a sunny park.\n4. What are these people doing? The parents are pushing the stroller, holding coffee, smiling, and taking a walk together.\n\nPicture 2 (Shopping at the Supermarket):\n1. What do you see? I see shelves full of vegetables, lettuce, tomatoes, fresh oranges, pears, a scale, and a shopping cart.\n2. How many people do you see? I see two people: on the left a bearded man in a gray sweater and jeans holding a shopping cart, and on the right a smiling woman in a brown sweater and light jeans.\n3. Where are these people? They are in the fruit and vegetable aisle of a supermarket.\n4. What are these people doing? They are shopping for groceries together. The woman looks at a package in her hands while the man pushes the cart.\n\nPicture 3 (Barbecue in the Park):\n1. What do you see? I see a black barbecue grill with sausages, a silver pot, green trees, and a red picnic blanket in the background.\n2. How many people do you see? In front stand two people: a man with glasses, a plaid shirt, and a green apron, and a woman in a light tank top. Two more people walk behind them.\n3. Where are these people? They are outdoors in summer in a park or garden.\n4. What are these people doing? They are having a weekend barbecue together, smiling, and cooking food.',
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
          'Guten Tag, Herr Doktor! Meine Tochter hat seit gestern Halsschmerzen.',
          'Hat sie auch Fieber oder Husten?',
          'Wie oft muss sie diesen Hustensaft nehmen?',
          'Darf sie morgen schon wieder in die Schule gehen?',
          'Vielen Dank für Ihre Hilfe, Herr Doktor!',
        ],
        usefulPhrasesEn: [
          'Good day, Doctor! My daughter has had a sore throat since yesterday.',
          'Does she also have a fever or a cough?',
          'How often does she have to take this cough syrup?',
          'May she go back to school tomorrow?',
          'Thank you very much for your help, Doctor!',
        ],
        images: [
          {
            id: 'set3_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Beim Kinderarzt)',
            imageUrl: BUILTIN_SET_3_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte die Mutter rechts sein!\nExaminer: Guten Tag! Bitte setzen Sie sich. Was fehlt denn der kleinen Patientin heute?\nStudent: Guten Tag, Herr Doktor! Meine Tochter Anna hat seit gestern Abend Fieber und starke Halsschmerzen.\nExaminer: Oh, das tut mir leid. Hat sie auch Husten oder Bauchschmerzen?\nStudent: Ja, sie hustet heute Morgen ein bisschen, aber ihr Bauch tut nicht weh.\nExaminer: Alles klar, Anna, dann schauen wir uns das mal an. Wie hoch ist ihr Fieber?\nStudent: Heute früh hatte sie 38,5 Grad.\nExaminer: Keine Sorge, das ist nur eine leichte Erkältung. Ich schreibe Ihnen einen Kinder-Hustensaft auf.\nStudent: Vielen Dank! Wie oft muss Anna den Saft am Tag nehmen?\nExaminer: Geben Sie ihr bitte morgens und abends jeweils einen kleinen Löffel nach dem Essen.\nStudent: Verstehe. Muss sie auch viel trinken und im Bett bleiben?\nExaminer: Ja, bitte geben Sie ihr viel warmen Tee oder Wasser und lassen Sie sie zwei Tage zu Hause ausruhen.\nStudent: Darf sie am Donnerstag schon wieder in die Schule gehen?\nExaminer: Wenn sie ab Mittwoch kein Fieber mehr hat, kann sie am Donnerstag wieder gehen.\nStudent: Hier ist noch unsere Versichertenkarte. Brauchen wir noch einen Kontrolltermin?\nExaminer: Nur wenn das Fieber bis Freitag bleibt. Gute Besserung für die kleine Anna!\nStudent: Vielen herzlichen Dank, Herr Doktor! Auf Wiedersehen.',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the mother on the right!\nExaminer: Good day! Please sit down. What seems to be wrong with our young patient today?\nStudent: Good day, Doctor! Since yesterday evening my daughter Anna has had a fever and a bad sore throat.\nExaminer: Oh, I am sorry to hear that. Does she also have a cough or stomach ache?\nStudent: Yes, she is coughing a little this morning, though her stomach does not hurt.\nExaminer: All right, Anna, let us take a look. How high is her temperature?\nStudent: Earlier this morning she had 38.5 degrees.\nExaminer: Do not worry, it is just a mild cold. I will prescribe a children’s cough syrup for you.\nStudent: Thank you! How often must Anna take the syrup each day?\nExaminer: Please give her one small spoonful each morning and evening after eating.\nStudent: I understand. Should she also drink plenty and stay in bed?\nExaminer: Yes, please give her lots of warm tea or water and let her rest at home for two days.\nStudent: May she go back to school on Thursday?\nExaminer: If she has no fever left from Wednesday onward, she can go back on Thursday.\nStudent: Here is our health insurance card. Do we need another check-up appointment?\nExaminer: Only if the fever lasts until Friday. Get well soon, little Anna!\nStudent: Thank you very much, Doctor! Goodbye.',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-04',
    title: 'ÖSD A1 Satz 4: Reisen, Urlaub & Im Hotel einchecken',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Reisepläne (6 Themenblasen), Bahnhof/Stadtplan/Werkstatt & Beratung am Info-Schalter',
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
          'Mein nächstes Reiseziel ist Salzburg / München.',
          'Ich fahre am liebsten mit dem Zug, weil das sehr bequem ist.',
          'Mein Zimmer hat ein großes Fenster und einen Schrank.',
          'Im Sommer ist das Wetter warm und sonnig.',
          'Ich reise oft mit meiner Familie oder mit Freunden.',
        ],
        usefulPhrasesEn: [
          'My next travel destination is Salzburg / Munich.',
          'I prefer traveling by train because it is very comfortable.',
          'My room has a large window and a wardrobe.',
          'In summer the weather is warm and sunny.',
          'I often travel with my family or with friends.',
        ],
        images: [
          {
            id: 'set4_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Reisen & Unterkunft)',
            imageUrl: BUILTIN_SET_4_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Reiseziel?:\nIch reise im August sehr gern nach Österreich. Salzburg und die Berge gefallen mir besonders gut.\n\n• Verkehrsmittel?:\nIch fahre fast immer mit dem Zug oder mit dem Bus. Die Zugfahrt dauert drei Stunden und ist ruhig.\n\n• Mein Zimmer ...:\nZu Hause ist mein Zimmer klein, aber gemütlich. Im Hotel wünsche ich mir ein ruhiges Zimmer mit Dusche.\n\n• Wetter?:\nIm Sommer scheint oft die Sonne und es hat fünfundzwanzig Grad. Wenn es regnet, besuche ich ein Museum.\n\n• Mit wem?:\nIn den Urlaub fahre ich meistens mit meiner Schwester oder mit zwei guten Freunden aus dem Deutschkurs.\n\n• Gepäck?:\nFür eine kurze Reise nehme ich nur einen kleinen blauen Koffer und einen Rucksack mit meinem Pass mit.',
        sampleDialogueOrSpeechEn:
          '• Destination?:\nIn August I really like traveling to Austria. I especially like Salzburg and the mountains.\n\n• Means of transport?:\nI almost always travel by train or bus. The train ride takes three hours and is quiet.\n\n• My room ...:\nAt home my room is small, but cozy. In a hotel I prefer a quiet room with a shower.\n\n• Weather?:\nIn summer the sun often shines and it is twenty-five degrees. When it rains, I visit a museum.\n\n• With whom?:\nI usually go on vacation with my sister or with two good friends from my German class.\n\n• Luggage?:\nFor a short trip I only take a small blue suitcase and a backpack with my passport.',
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
          'Ich sehe einen Bahnsteig mit rotem Zug / einen großen blauen Stadtplan / ein rotes Auto.',
          'Die Reisenden haben Koffer und Rucksäcke / die Urlauber zeigen nach links.',
          'Sie sind am Bahnhof / auf einer Straße in der Stadt / in einer Autowerkstatt.',
          'Sie warten auf den Zug / suchen den Weg auf der Karte / sprechen mit dem Mechaniker.',
        ],
        usefulPhrasesEn: [
          'I see a train platform with a red train / a large blue city map / a red car.',
          'The travelers have suitcases and backpacks / the tourists are pointing to the left.',
          'They are at the train station / on a street in the city / in a car repair shop.',
          'They are waiting for the train / looking for the way on the map / talking to the mechanic.',
        ],
        images: [
          {
            id: 'set4_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_4_PHOTOS.bild1,
          },
          {
            id: 'set4_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_4_PHOTOS.bild2,
          },
          {
            id: 'set4_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_4_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Am Bahnhof):\n1. Was sehen Sie? Ich sehe einen roten Regionalzug, zwei Koffer auf Rollen, eine Bahnhofsuhr und das blaue Schild für Gleis 18.\n2. Wie viele Personen sehen Sie? Im Vordergrund stehen zwei Reisende, ein Mann und eine Frau, mit Rucksäcken und großen Koffern.\n3. Wo sind diese Personen? Sie stehen auf dem Bahnsteig in einem großen Bahnhof.\n4. Was machen diese Personen? Sie planen ihre Reise und warten neben ihrem Gepäck auf die Abfahrt des Zuges.\n\nBild 2 (Touristen mit Stadtplan):\n1. Was sehen Sie? Ich sehe einen großen blauen Stadtplan, Häuser, Rucksäcke und im Hintergrund das grüne Zeichen einer Apotheke.\n2. Wie viele Personen sehen Sie? Vorne stehen zwei Touristen: eine lächelnde Frau zeigt mit dem Finger vorwärts, und ein Mann mit Sonnenbrille und blauem Rucksack hält den Stadtplan. Hinten läuft eine Person in einer orangen Jacke.\n3. Wo sind diese Personen? Sie sind draußen auf einer Straße in einer fremden Stadt.\n4. Was machen diese Personen? Sie machen Urlaub, schauen auf die Karte und suchen eine Sehenswürdigkeit oder ein Museum.\n\nBild 3 (In der Autowerkstatt):\n1. Was sehen Sie? Ich sehe ein rotes Auto mit offener Motorhaube, einen Motor, einen roten Rucksack und ein Klemmbrett.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links steht eine junge Frau mit Jeansjacke und rechts ein Mechaniker in dunkler Arbeitshose und weißem T-Shirt.\n3. Wo sind diese Personen? Sie sind in einer hellen Autowerkstatt.\n4. Was machen diese Personen? Das Auto hat vielleicht ein Problem; die Kundin spricht mit dem Mechaniker und er schreibt etwas auf.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (At the Train Station):\n1. What do you see? I see a red regional train, two wheeled suitcases, a station clock, and the blue sign for Platform 18.\n2. How many people do you see? In the foreground stand two travelers, a man and a woman, with backpacks and large suitcases.\n3. Where are these people? They are standing on the platform at a large train station.\n4. What are these people doing? They are planning their journey and waiting beside their luggage for the train departure.\n\nPicture 2 (Tourists with a City Map):\n1. What do you see? I see a large blue folded street map, city buildings, backpacks, and a green pharmacy sign in the background.\n2. How many people do you see? In front stand two tourists: a smiling woman pointing ahead, and a man with sunglasses and a blue backpack holding the map. Someone in an orange jacket walks behind them.\n3. Where are these people? They are outdoors on a street in a city they are visiting.\n4. What are these people doing? They are sightseeing, checking the map, and looking for directions to a landmark.\n\nPicture 3 (At the Car Repair Shop):\n1. What do you see? I see a red car with an open hood, its engine, a red backpack, and a clipboard.\n2. How many people do you see? I see two people: on the left a young woman in a denim jacket and on the right a male mechanic in dark overalls and a white T-shirt.\n3. Where are these people? They are inside a bright car repair garage.\n4. What are these people doing? The car needs a repair; the customer talks with the mechanic while he takes notes.',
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
          'Guten Tag! Können Sie mir auf diesem Stadtplan das Zentrum zeigen?',
          'Wie komme ich von hier zum Museum oder zum Bahnhof?',
          'Kann man zu Fuß gehen oder fährt dort ein Bus?',
          'Wann öffnet das Museum am Morgen?',
          'Haben Sie WLAN im Hotel und wann gibt es Frühstück?',
        ],
        usefulPhrasesEn: [
          'Good day! Can you show me the city center on this city map?',
          'How do I get from here to the museum or the train station?',
          'Can one walk there, or does a bus go there?',
          'When does the museum open in the morning?',
          'Do you have Wi-Fi at the hotel and what time is breakfast?',
        ],
        images: [
          {
            id: 'set4_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Info-Schalter / Hotelrezeption)',
            imageUrl: BUILTIN_SET_4_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte die Besucherin rechts mit der rosa Bluse sein!\nExaminer: Guten Tag! Herzlich willkommen bei uns. Wie kann ich Ihnen helfen?\nStudent: Guten Tag! Ich bin neu hier in der Stadt und habe eine Frage zu diesem Stadtplan.\nExaminer: Sehr gerne! Wohin möchten Sie denn gehen?\nStudent: Ich möchte heute Nachmittag das Kunstmuseum und das alte Schloss besuchen.\nExaminer: Kein Problem, ich zeige es Ihnen gleich auf der Karte. Wir sind genau hier.\nStudent: Kann ich vom Hotel zu Fuß bis zum Museum gehen oder ist es weit?\nExaminer: Zu Fuß sind es etwa zwanzig Minuten, oder Sie nehmen direkt vor der Tür die Straßenbahn Linie 4.\nStudent: Die Straßenbahn ist praktisch! Wie oft fährt sie und wie lange dauert die Fahrt?\nExaminer: Sie fährt alle zehn Minuten und die Fahrt dauert nur fünf Minuten bis zur Haltestelle „Zentrum“.\nStudent: Super! Wann öffnet und schließt das Museum heute?\nExaminer: Es hat heute von 10 Uhr bis 18 Uhr geöffnet.\nStudent: Und wie viel kostet der Eintritt ungefähr?\nExaminer: Eine normale Eintrittskarte kostet 12 Euro.\nStudent: Vielen Dank für die guten Tipps! Kann ich den Stadtplan mitnehmen?\nExaminer: Ja, natürlich! Ich wünsche Ihnen einen wunderbaren Tag in unserer Stadt.\nStudent: Danke sehr! Auf Wiedersehen.',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the visitor on the right in the pink blouse!\nExaminer: Good day! Welcome here. How can I help you?\nStudent: Good day! I am new in the city and have a question about this city map.\nExaminer: With pleasure! Where would you like to go?\nStudent: This afternoon I would like to visit the art museum and the old castle.\nExaminer: No problem, I will show you right away on the map. We are right here.\nStudent: Can I walk from the hotel to the museum or is it far?\nExaminer: Walking takes about twenty minutes, or you can take tram line 4 right outside the door.\nStudent: The tram is convenient! How often does it run and how long does the ride take?\nExaminer: It runs every ten minutes and the ride only takes five minutes to the "Zentrum" stop.\nStudent: Great! When does the museum open and close today?\nExaminer: Today it is open from 10:00 AM until 6:00 PM.\nStudent: And roughly how much is admission?\nExaminer: A standard ticket costs 12 euros.\nStudent: Thank you for the great tips! May I take the city map with me?\nExaminer: Yes, of course! I wish you a wonderful day in our city.\nStudent: Thank you very much! Goodbye.',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-05',
    title: 'ÖSD A1 Satz 5: Gesundheit, Körper & In der Apotheke',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Gesund leben (6 Themenblasen), Halsschmerzen/Knieschmerzen/Tierarzt & Apotheke',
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
          'Mir geht es heute sehr gut, danke!',
          'Ich schlafe jede Nacht sieben bis acht Stunden.',
          'Wenn ich krank bin, gehe ich zum Arzt und bleibe im Bett.',
          'Ich trinke jeden Tag zwei Liter Wasser und esse viel Obst.',
          'Am Morgen mache ich Gymnastik oder gehe spazieren.',
        ],
        usefulPhrasesEn: [
          'I am doing very well today, thank you!',
          'I sleep seven to eight hours every night.',
          'When I am sick, I go to the doctor and stay in bed.',
          'I drink two liters of water every day and eat plenty of fruit.',
          'In the morning I do gymnastics or go for a walk.',
        ],
        images: [
          {
            id: 'set5_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Gesundheit & Alltag)',
            imageUrl: BUILTIN_SET_5_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Wie geht’s?:\nMir geht es heute sehr gut, danke der Nachfrage! Ich habe gestern gut geschlafen und bin fit.\n\n• Schlaf?:\nUnter der Woche gehe ich um elf Uhr ins Bett und schlafe acht Stunden. Am Wochenende schlafe ich länger.\n\n• Arztbesuch?:\nZum Glück bin ich selten krank. Nur zweimal im Jahr gehe ich zur Kontrolle zu meiner Hausärztin.\n\n• Sport & Fitness?:\nIch jogge zweimal pro Woche im Park und fahre jeden Tag mit dem Fahrrad zur Arbeit.\n\n• Obst & Wasser?:\nIch esse jeden Morgen einen Apfel oder eine Banane und trinke viel stilles Wasser und Kräutertee.\n\n• Morgens ...:\nMorgens trinke ich zuerst ein großes Glas Wasser, dusche warm und frühstücke dann in Ruhe.',
        sampleDialogueOrSpeechEn:
          '• How are you?:\nI am doing very well today, thank you for asking! I slept well yesterday and feel fit.\n\n• Sleep?:\nDuring the week I go to bed at eleven o’clock and sleep eight hours. On weekends I sleep longer.\n\n• Doctor visits?:\nLuckily I am rarely sick. Only twice a year I go to my family doctor for a check-up.\n\n• Sports & fitness?:\nI jog twice a week in the park and ride my bicycle to work every day.\n\n• Fruit & water?:\nEvery morning I eat an apple or a banana and drink plenty of still water and herbal tea.\n\n• In the morning ...:\nIn the morning I first drink a large glass of water, take a warm shower, and then have breakfast calmly.',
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
          'Ich sehe eine Ärztin mit Stethoskop / ein Paar auf einer Parkbank / eine Tierärztin mit Hund.',
          'Die ältere Frau hält ihren Hals / ihr Knie / Der Mann streichelt den Hund.',
          'Sie sind in einer Arztpraxis / draußen im Park / beim Tierarzt.',
          'Sie beschreibt ihre Schmerzen / er hilft ihr / sie schauen ein Röntgenbild an.',
        ],
        usefulPhrasesEn: [
          'I see a female doctor with a stethoscope / a couple on a park bench / a female vet with a dog.',
          'The older woman is holding her neck / her knee / The man is petting the dog.',
          'They are in a doctor’s office / outside in the park / at the vet’s.',
          'She is describing her pain / he is helping her / they are looking at an X-ray.',
        ],
        images: [
          {
            id: 'set5_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_5_PHOTOS.bild1,
          },
          {
            id: 'set5_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_5_PHOTOS.bild2,
          },
          {
            id: 'set5_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_5_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Bei der Ärztin: Halsschmerzen):\n1. Was sehen Sie? Ich sehe einen weißen Tisch, ein Stethoskop, einen Kugelschreiber, ein Blatt Papier und eine Tasse.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Frauen: links eine junge Ärztin im weißen Kittel und rechts eine ältere Patientin mit Brille, pinkem Schal und blauer Jacke.\n3. Wo sind diese Personen? Sie sind in einem hellen Untersuchungszimmer in einer Arztpraxis.\n4. Was machen diese Personen? Die Patientin zeigt auf ihren Hals, weil sie Halsschmerzen hat, und die Ärztin hört ihr genau zu und macht Notizen.\n\nBild 2 (Knieschmerzen auf der Parkbank):\n1. Was sehen Sie? Ich sehe eine hölzerne Parkbank, eine schwarze Handtasche, rote Turnschuhe und viele grüne Bäume im Hintergrund.\n2. Wie viele Personen sehen Sie? Ich sehe zwei ältere Personen: links sitzt eine Frau mit blonden Haaren im blauen T-Shirt und schwarzen Hosen, rechts ein Mann mit weißen Haaren im weißen T-Shirt und Jeans.\n3. Wo sind diese Personen? Sie sitzen draußen im Park auf einer Bank.\n4. Was machen diese Personen? Der Frau tut ihr Knie sehr weh, sie hält es mit beiden Händen und der Mann schaut besorgt und tröstet sie.\n\nBild 3 (Beim Tierarzt mit Hund):\n1. Was sehen Sie? Ich sehe einen großen hellen Hund, ein Röntgenbild, ein Stethoskop und weiße Ordnerschränke.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen und einen Hund: links eine lächelnde Tierärztin im weißen Kittel mit dem Röntgenbild und rechts einen Mann im hellblauen Hemd.\n3. Wo sind diese Personen? Sie sind in einer Tierarztpraxis.\n4. Was machen diese Personen? Der Mann ist mit seinem Hund zur Kontrolle gekommen; er streichelt den Hund und die Tierärztin erklärt das Röntgenbild.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (At the Doctor with a Sore Throat):\n1. What do you see? I see a white desk, a stethoscope, a pen, a sheet of paper, and a cup.\n2. How many people do you see? I see two women: on the left a young female doctor in a white coat, and on the right an older female patient wearing glasses, a pink scarf, and a navy jacket.\n3. Where are these people? They are in a bright consultation room at a medical clinic.\n4. What are these people doing? The patient holds her throat because it hurts, and the doctor listens attentively while taking notes.\n\nPicture 2 (Knee Pain on a Park Bench):\n1. What do you see? I see a wooden park bench, a black handbag, red sneakers, and green trees in the background.\n2. How many people do you see? I see two older people: on the left a blonde woman in a blue shirt and black pants, and on the right a white-haired man in a white T-shirt and blue jeans.\n3. Where are these people? They are sitting outdoors on a park bench.\n4. What are these people doing? The woman’s knee hurts badly; she holds it with both hands while the man looks concerned and comforts her.\n\nPicture 3 (At the Vet with a Dog):\n1. What do you see? I see a large light-colored Labrador dog, an X-ray scan, a stethoscope, and white shelves.\n2. How many people do you see? I see two people and one dog: on the left a smiling female veterinarian in a white coat holding the X-ray, and on the right a man in a light blue polo shirt.\n3. Where are these people? They are at a veterinary clinic.\n4. What are these people doing? The man brought his dog for a check-up; he comforts the dog while the vet explains the X-ray.',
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
          'Guten Tag! Ich bin erkältet und habe Halsschmerzen.',
          'Welches Medikament können Sie mir empfehlen?',
          'Wie oft muss ich die Tabletten nehmen?',
          'Vor oder nach dem Essen?',
          'Ich nehme auch noch einen Kamillentee, bitte.',
        ],
        usefulPhrasesEn: [
          'Good day! I have a cold and a sore throat.',
          'Which medication can you recommend to me?',
          'How often do I have to take the tablets?',
          'Before or after meals?',
          'I will also take some chamomile tea, please.',
        ],
        images: [
          {
            id: 'set5_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Apotheke)',
            imageUrl: BUILTIN_SET_5_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte die Kundin links sein!\nExaminer: Guten Tag in der Apotheke! Wie kann ich Ihnen heute helfen?\nStudent: Guten Tag! Ich habe seit gestern starke Halsschmerzen und Husten. Was hilft dagegen?\nExaminer: Haben Sie auch Fieber oder Kopfschmerzen?\nStudent: Nur leichte Kopfschmerzen, aber kein Fieber.\nExaminer: Dann empfehle ich Ihnen diese Halstabletten. Die helfen sehr schnell.\nStudent: Vielen Dank! Wie oft am Tag muss ich die Tabletten nehmen?\nExaminer: Nehmen Sie bitte dreimal am Tag eine Tablette — morgens, mittags und abends nach dem Essen.\nStudent: Verstehe. Brauche ich für dieses Medikament ein Rezept vom Arzt?\nExaminer: Nein, diese Tabletten bekommen Sie ohne Rezept. Haben Sie noch andere Fragen?\nStudent: Haben Sie auch einen guten Tee gegen Erkältung?\nExaminer: Ja, hier oben haben wir einen warmen Kamillen- und Salbeitee. Möchten Sie eine Packung?\nStudent: Ja, sehr gern! Wie viel kosten die Tabletten und der Tee zusammen?\nExaminer: Die Tabletten kosten 8,90 Euro und der Tee kostet 3,60 Euro — also zusammen 12 Euro und 50 Cent.\nStudent: Kann ich bitte mit meiner Bankkarte zahlen?\nExaminer: Ja, halten Sie die Karte einfach hier an das Gerät.\nStudent: Danke schön! Hier ist mein Beleg.\nExaminer: Bitte sehr! Trinken Sie viel warmes Wasser und schonen Sie sich. Gute Besserung!\nStudent: Vielen Dank für die nette Beratung! Auf Wiedersehen.',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the customer on the left!\nExaminer: Good day at the pharmacy! How can I help you today?\nStudent: Good day! Since yesterday I have had a bad sore throat and a cough. What helps against that?\nExaminer: Do you also have a fever or a headache?\nStudent: Only a mild headache, but no fever.\nExaminer: Then I recommend these throat lozenges. They help very quickly.\nStudent: Thank you very much! How many times a day must I take the tablets?\nExaminer: Please take one tablet three times a day — morning, noon, and evening after eating.\nStudent: I understand. Do I need a doctor’s prescription for this medicine?\nExaminer: No, you can get these tablets without a prescription. Do you have any other questions?\nStudent: Do you also have a good tea for a cold?\nExaminer: Yes, up here we have a soothing chamomile and sage tea. Would you like a box?\nStudent: Yes, gladly! How much do the tablets and the tea cost together?\nExaminer: The tablets cost 8.90 euros and the tea costs 3.60 euros — so 12 euros and 50 cents together.\nStudent: Can I pay with my bank card, please?\nExaminer: Yes, simply tap your card on the terminal right here.\nStudent: Thank you! Here is my receipt.\nExaminer: You are welcome! Drink plenty of warm water and get some rest. Get well soon!\nStudent: Thank you very much for the kind advice! Goodbye.',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-06',
    title: 'ÖSD A1 Satz 6: Essen, Trinken & Im Restaurant bestellen',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Ernährung (6 Themenblasen), Metzgerei/Wochenmarkt/Kaffee & Im Restaurant bestellen',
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
          'Zum Frühstück esse ich gern Brötchen mit Marmelade und Käse.',
          'Mein Lieblingsessen ist Nudeln mit Tomatensauce und Salat.',
          'Am Abend koche ich oft zusammen mit meinem Partner / meiner Familie.',
          'Zum Essen trinke ich am liebsten Mineralwasser oder Apfelsaft.',
          'Am Samstag gehe ich manchmal mit Freunden ins Restaurant.',
        ],
        usefulPhrasesEn: [
          'For breakfast I like eating bread rolls with jam and cheese.',
          'My favorite food is pasta with tomato sauce and salad.',
          'In the evening I often cook together with my partner / my family.',
          'With meals I prefer drinking mineral water or apple juice.',
          'On Saturday I sometimes go to a restaurant with friends.',
        ],
        images: [
          {
            id: 'set6_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Essen & Trinken)',
            imageUrl: BUILTIN_SET_6_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Frühstück?:\nAm Morgen frühstücke ich um halb acht. Ich esse ein Ei, Brot mit Butter und trinke eine Tasse Kaffee.\n\n• Mittagessen?:\nZu Mittag esse ich meistens in der Kantine eine Gemüsesuppe oder Reis mit Hähnchen und Salat.\n\n• Mein Lieblingsessen ...:\nMein Lieblingsessen ist Pizza mit viel Gemüse oder frischer Fisch mit Kartoffeln.\n\n• Kochen?:\nIch koche sehr gern! Am liebsten mache ich am Wochenende eine große Pfanne mit Gemüse und Pasta.\n\n• Getränke?:\nUntertags trinke ich fast nur stilles Wasser. Nach dem Mittagessen trinke ich manchmal einen grünen Tee.\n\n• Restaurant?:\nEinmal im Monat gehe ich mit Freunden in ein italienisches Restaurant in der Innenstadt.',
        sampleDialogueOrSpeechEn:
          '• Breakfast?:\nIn the morning I have breakfast at 7:30. I eat an egg, bread with butter, and drink a cup of coffee.\n\n• Lunch?:\nFor lunch I usually eat vegetable soup or rice with chicken and salad in the cafeteria.\n\n• My favorite food ...:\nMy favorite food is pizza with lots of vegetables or fresh fish with potatoes.\n\n• Cooking?:\nI really love cooking! On the weekend I like making a big pan of vegetables and pasta.\n\n• Drinks?:\nDuring the day I almost only drink still water. After lunch I sometimes drink a green tea.\n\n• Restaurant?:\nOnce a month I go with friends to an Italian restaurant in the city center.',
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
          'Ich sehe eine Fleischtheke mit Würsten / rote Tomaten und Salat auf dem Markt / Kaffee und Kuchen.',
          'Die Kundin zeigt auf das Fleisch / Der Mann reicht grünen Salat / Die Frauen essen Kuchen.',
          'Sie sind in einer Metzgerei / auf einem Wochenmarkt / im Wohnzimmer.',
          'Sie kaufen frische Lebensmittel ein oder trinken zusammen Kaffee und essen Kuchen.',
        ],
        usefulPhrasesEn: [
          'I see a meat counter with sausages / red tomatoes and lettuce at the market / coffee and cake.',
          'The customer is pointing at the meat / The man is handing over green lettuce / The women are eating cake.',
          'They are in a butcher’s shop / at a weekly market / in the living room.',
          'They are buying fresh groceries or drinking coffee and eating cake together.',
        ],
        images: [
          {
            id: 'set6_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_6_PHOTOS.bild1,
          },
          {
            id: 'set6_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_6_PHOTOS.bild2,
          },
          {
            id: 'set6_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_6_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (An der Fleischtheke / Metzgerei):\n1. Was sehen Sie? Ich sehe eine große Glastheke mit viel Fleisch und Würstchen, eine Waage und eine Tasche.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links einen Metzger im weißen Kittel und rechts eine Kundin in einer hellen karierten Bluse.\n3. Wo sind diese Personen? Sie sind in einer Metzgerei oder an der Fleischtheke im Supermarkt.\n4. Was machen diese Personen? Die Frau zeigt auf ein Stück Fleisch und bestellt, und der Verkäufer legt das Fleisch aus der Theke heraus.\n\nBild 2 (Auf dem Wochenmarkt):\n1. Was sehen Sie? Ich sehe viele Kisten mit roten Tomaten, Frühlingszwiebeln, Kohl und frischem grünem Salat an Marktständen.\n2. Wie viele Personen sehen Sie? Vorne stehen zwei Personen: links ein lächelnder Mann im weißen Hemd und rechts eine Frau in einer blauen Schürze. Im Hintergrund geht noch ein Mann.\n3. Wo sind diese Personen? Sie sind draußen auf einem sonnigen Wochenmarkt.\n4. Was machen diese Personen? Der Kunde kauft frisches Gemüse ein, und die Marktfrau gibt ihm den grünen Salat.\n\nBild 3 (Kaffee und Kuchen zu Hause):\n1. Was sehen Sie? Ich sehe zwei kleine Teller mit Kuchen, ein Glas Wasser, eine Schüssel auf dem Tisch, Sessel und eine grüne Pflanze.\n2. Wie viele Personen sehen Sie? Ich sehe zwei ältere Frauen: links eine Frau mit Brille und gelber Bluse, rechts eine Frau in einer weißen Bluse.\n3. Wo sind diese Personen? Sie sitzen zu Hause in einem hellen Wohnzimmer.\n4. Was machen diese Personen? Sie essen zusammen ein Stück Kuchen, lachen und unterhalten sich fröhlich.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (At the Butcher Counter):\n1. What do you see? I see a large glass refrigerated counter with meat and sausages, a scale, and a shopping bag.\n2. How many people do you see? I see two people: on the left a male butcher in a white coat, and on the right a female customer in a light plaid shirt.\n3. Where are these people? They are inside a butcher shop or at the supermarket meat counter.\n4. What are these people doing? The customer points to a cut of meat to order, and the butcher picks it up from the counter.\n\nPicture 2 (At the Outdoor Market):\n1. What do you see? I see crates of ripe red tomatoes, scallions, cabbage, and fresh green lettuce at outdoor market stalls.\n2. How many people do you see? In front stand two people: on the left a smiling man in a white shirt and on the right a woman in a blue apron. Another shopper walks in the background.\n3. Where are these people? They are outdoors at a sunny farmers market.\n4. What are these people doing? The man is buying fresh vegetables, and the market vendor hands him the green lettuce.\n\nPicture 3 (Cake Together at Home):\n1. What do you see? I see two small plates with cake, a glass of water, a bowl on the coffee table, armchairs, and a green houseplant.\n2. How many people do you see? I see two older women: on the left a woman wearing glasses and a yellow shirt, and on the right a woman in a white blouse.\n3. Where are these people? They are sitting at home in a bright living room.\n4. What are these people doing? They are eating cake together, smiling, and chatting cheerfully.',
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
          'Herr Ober / Entschuldigung, können wir bitte bestellen?',
          'Was empfehlen Sie heute als Tagesgericht?',
          'Ich möchte bitte die Gemüsesuppe und danach Fisch.',
          'Bringen Sie uns bitte eine Flasche Mineralwasser ohne Kohlensäure.',
          'Zahlen, bitte! Wir möchten getrennt / zusammen bezahlen.',
        ],
        usefulPhrasesEn: [
          'Waiter / Excuse me, could we please order?',
          'What do you recommend as today’s daily special?',
          'I would like the vegetable soup and fish afterward, please.',
          'Please bring us a bottle of still mineral water.',
          'Check, please! We would like to pay separately / together.',
        ],
        images: [
          {
            id: 'set6_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Restaurant)',
            imageUrl: BUILTIN_SET_6_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte der Gast am Tisch sein!\nExaminer: Guten Tag! Haben Sie schon gewählt oder brauchen Sie noch etwas Zeit?\nStudent: Guten Tag! Wir möchten gerne bestellen. Was ist heute die Tagessuppe?\nExaminer: Heute haben wir eine frische Tomatensuppe mit Kräutern.\nStudent: Das klingt lecker! Ich nehme bitte einmal die Tomatensuppe und danach Spaghetti mit Gemüse.\nExaminer: Sehr gerne. Und was darf ich Ihnen zu trinken bringen?\nStudent: Für mich bitte ein großes Glas Apfelsaftschorle und eine Flasche stilles Wasser.\nExaminer: Möchten Sie auch einen kleinen gemischten Salat vorweg?\nStudent: Nein, danke, die Suppe genügt mir. Wie lange dauert das Essen ungefähr?\nExaminer: Nur etwa fünfzehn Minuten. Haben Sie Allergien oder besondere Wünsche?\nStudent: Nein, ich esse alles, aber bitte ohne Nüsse.\nExaminer: Alles klar, ich notiere das sofort für die Küche. Guten Appetit!\nStudent: Vielen Dank! ... Entschuldigung, das Essen war wirklich fantastisch. Wir möchten gern zahlen!\nExaminer: Sehr gerne! Möchten Sie zusammen oder getrennt zahlen?\nStudent: Alles zusammen, bitte. Wie viel macht das?\nExaminer: Das sind zusammen 26 Euro und 40 Cent.\nStudent: Hier sind 30 Euro. Stimmt so!\nExaminer: Oh, vielen herzlichen Dank! Kommen Sie bald wieder. Auf Wiedersehen!\nStudent: Sehr gerne! Danke und auf Wiedersehen.',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the guest at the table!\nExaminer: Good day! Have you chosen yet, or do you still need a little time?\nStudent: Good day! We would like to order, please. What is today’s soup of the day?\nExaminer: Today we have a fresh tomato soup with herbs.\nStudent: That sounds delicious! I will take the tomato soup once, and afterwards spaghetti with vegetables, please.\nExaminer: With pleasure. And what may I bring you to drink?\nStudent: For me a large glass of apple juice spritzer and a bottle of still water, please.\nExaminer: Would you also like a small mixed salad first?\nStudent: No, thank you, the soup is enough for me. About how long will the food take?\nExaminer: Only about fifteen minutes. Do you have any allergies or special requests?\nStudent: No, I eat everything, but no nuts please.\nExaminer: All right, I will note that right away for the kitchen. Enjoy your meal!\nStudent: Thank you very much! ... Excuse me, the meal was truly fantastic. We would like to pay!\nExaminer: Gladly! Would you like to pay together or separately?\nStudent: All together, please. How much does that come to?\nExaminer: That is 26 euros and 40 cents altogether.\nStudent: Here are 30 euros. Keep the change!\nExaminer: Oh, thank you very much! Please come again soon. Goodbye!\nStudent: Gladly! Thank you and goodbye.',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-07',
    title: 'ÖSD A1 Satz 7: Schule, Deutschkurs & Bücher in der Bibliothek ausleihen',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Sprachenlernen (6 Themenblasen), Sprachkurs/Lernen/Buchhandlung & In der Bibliothek',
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
          'Mein Deutschkurs findet dreimal pro Woche am Vormittag statt.',
          'Ich lerne Deutsch für meine Arbeit und für mein Leben hier.',
          'Am Abend mache ich eine Stunde lang meine Hausaufgaben.',
          'Ich lese gern kurze Bücher und Zeitungen auf Deutsch.',
          'Mein Ziel ist die Prüfung auf Niveau A2 im nächsten Jahr.',
        ],
        usefulPhrasesEn: [
          'My German course takes place three times a week in the morning.',
          'I am learning German for my job and for my life here.',
          'In the evening I do my homework for one hour.',
          'I like reading short books and newspapers in German.',
          'My goal is the A2-level exam next year.',
        ],
        images: [
          {
            id: 'set7_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Schule & Deutschkurs)',
            imageUrl: BUILTIN_SET_7_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Deutschkurs?:\nIch besuche seit acht Wochen einen A1-Intensivkurs in der Sprachschule. Wir sind zehn nette Leute in der Klasse.\n\n• Warum Deutsch?:\nIch lerne Deutsch, weil ich hier wohnen, neue Freunde finden und in meinem Beruf arbeiten möchte.\n\n• Schule?:\nDie Schule liegt im Zentrum in der Nähe von der U-Bahn. Die Klassenzimmer sind groß und sehr hell.\n\n• Hausaufgaben?:\nNach dem Unterricht mache ich jeden Nachmittag meine Hausaufgaben und wiederhole zwanzig neue Wörter.\n\n• Lesen?:\nIch lese gern einfache Texte im Lehrbuch und manchmal kurze Nachrichten im Internet.\n\n• Mein Ziel ...:\nMein Ziel ist es, bald ohne Angst im Alltag Deutsch zu sprechen und das ÖSD Zertifikat A1 zu bestehen.',
        sampleDialogueOrSpeechEn:
          '• German course?:\nFor eight weeks I have been attending an A1 intensive course at the language school. There are ten nice people in our class.\n\n• Why German?:\nI am learning German because I want to live here, make new friends, and work in my profession.\n\n• School?:\nThe school is in the center near the subway. The classrooms are big and very bright.\n\n• Homework?:\nAfter class I do my homework every afternoon and review twenty new words.\n\n• Reading?:\nI like reading simple texts in the textbook and sometimes short news articles online.\n\n• My goal ...:\nMy goal is to soon speak German in everyday life without fear and pass the ÖSD Certificate A1.',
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
          'Ich sehe eine Lehrerin am Flipchart / zwei Studentinnen am Tisch / eine Buchhandlung.',
          'Die Frauen schreiben mit Stiften in Hefte / Der Kunde zahlt für ein Buch.',
          'Sie sind im Klassenraum / am Lerntisch vor Regalen / in einer Buchhandlung.',
          'Sie haben Unterricht / lernen zusammen für die Prüfung / kaufen ein Buch.',
        ],
        usefulPhrasesEn: [
          'I see a female teacher at the flipchart / two female students at a table / a bookstore.',
          'The women are writing in notebooks with pens / The customer is paying for a book.',
          'They are in the classroom / at the study table in front of shelves / in a bookstore.',
          'They are having class / studying together for the exam / buying a book.',
        ],
        images: [
          {
            id: 'set7_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_7_PHOTOS.bild1,
          },
          {
            id: 'set7_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_7_PHOTOS.bild2,
          },
          {
            id: 'set7_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_7_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Im Deutschkurs):\n1. Was sehen Sie? Ich sehe ein weißes Flipchart mit deutschen Sätzen, ein Bücherregal mit Pflanzen, ein großes Fenster, offene Hefte und ein Deutschbuch auf dem Holztisch.\n2. Wie viele Personen sehen Sie? Ich sehe vier Personen: rechts steht eine freundliche Lehrerin in einer blauen Bluse, und am Tisch sitzen drei erwachsene Kursteilnehmer (zwei Frauen und ein Mann).\n3. Wo sind diese Personen? Sie sind in einem hellen Klassenraum in einer Sprachschule.\n4. Was machen diese Personen? Sie haben Deutschunterricht. Die Lehrerin erklärt neue Wörter an der Tafel und die Schüler schreiben mit und lächeln.\n\nBild 2 (Zusammen lernen am Tisch):\n1. Was sehen Sie? Ich sehe viele Bücher im Regal, offene Hefte, eine rote und eine blaue Mappe und zwei Stifte auf dem Tisch.\n2. Wie viele Personen sehen Sie? Ich sehe zwei junge Frauen: links eine Studentin mit lila Strickjacke und rechts eine Frau mit Brille und grauem Pullover.\n3. Wo sind diese Personen? Sie sitzen an einem Tisch in einer Bibliothek oder im Lernraum.\n4. Was machen diese Personen? Sie lernen zusammen für die Schule oder einen Deutschkurs, schreiben Notizen und lächeln.\n\nBild 3 (In der Buchhandlung):\n1. Was sehen Sie? Ich sehe große Regale voller bunter Bücher, einen Computer-Scanner und ein weißes Buch auf der Theke.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links steht ein älterer Mann mit grauen Haaren im blauen Hemd und rechts eine lächelnde Buchhändlerin in einer hellgelben Strickjacke.\n3. Wo sind diese Personen? Sie sind in einer großen Buchhandlung.\n4. Was machen diese Personen? Der Mann kauft ein Buch und die Verkäuferin gibt ihm das Buch über die Theke.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (In the German Class):\n1. What do you see? I see a white flipchart with German sentences, a bookshelf with plants, a large window, open notebooks, and a German textbook on the wooden table.\n2. How many people do you see? I see four people: on the right stands a friendly female teacher in a blue blouse, and three adult students (two women and one man) sit at the table.\n3. Where are these people? They are inside a bright classroom at a language school.\n4. What are these people doing? They are having a German lesson. The teacher explains new phrases on the board while the students take notes and smile.\n\nPicture 2 (Studying Together):\n1. What do you see? I see shelves full of books, open notebooks, a red and a blue folder, and two pens on the desk.\n2. How many people do you see? I see two young women: on the left a student in a purple cardigan, and on the right a woman wearing glasses and a gray sweater.\n3. Where are these people? They are sitting at a desk in a library or study room.\n4. What are these people doing? They are studying together for class or an exam, taking notes, and smiling.\n\nPicture 3 (At the Bookstore):\n1. What do you see? I see tall shelves full of colorful books, a barcode scanner, and a white book on the counter.\n2. How many people do you see? I see two people: on the left an older man with gray hair in a blue shirt, and on the right a smiling blonde female bookseller in a pale yellow cardigan.\n3. Where are these people? They are inside a large bookstore.\n4. What are these people doing? The man is buying a book and the clerk hands it to him across the counter.',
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
          'Guten Tag! Ich möchte gern ein Deutschbuch ausleihen.',
          'Hier ist mein Bibliotheksausweis.',
          'Wie lange darf ich die Bücher behalten?',
          'Wann muss ich sie zurückgeben?',
          'Wo stehen hier die Wörterbücher und A1-Bücher?',
        ],
        usefulPhrasesEn: [
          'Good day! I would like to borrow a German book.',
          'Here is my library card.',
          'How long may I keep the books?',
          'When do I have to return them?',
          'Where are the dictionaries and A1 books located here?',
        ],
        images: [
          {
            id: 'set7_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Bibliothek)',
            imageUrl: BUILTIN_SET_7_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte der Besucher an der Ausleihe sein!\nExaminer: Guten Tag! Willkommen in der Stadtbibliothek. Wie kann ich Ihnen helfen?\nStudent: Guten Tag! Ich möchte heute gern zwei Bücher für meinen Deutschkurs ausleihen.\nExaminer: Sehr gerne! Haben Sie schon einen Bibliotheksausweis dabei?\nStudent: Ja, hier ist meine Ausweiskarte.\nExaminer: Vielen Dank! Ich scanne die Karte und Ihre Bücher kurz ein. Welche Bücher haben Sie gewählt?\nStudent: Ein einfaches Deutsch-Wörterbuch und ein A1-Lesebuch.\nExaminer: Eine sehr gute Wahl! Möchten Sie vielleicht auch eine CD zum Hören mitnehmen?\nStudent: Oh ja, gern! Wo finde ich die CDs?\nExaminer: Gleich dort drüben im zweiten Regal links.\nStudent: Danke! Wie lange darf ich die Bücher und die CD behalten?\nExaminer: Sie können alles vier Wochen lang ausleihen.\nStudent: Und bis wann genau muss ich die Bücher zurückgeben?\nExaminer: Das Rückgabedatum ist der zwölfte Mai. Hier ist Ihr kleiner Zettel mit dem Datum.\nStudent: Vielen Dank! Kann ich das Buch bei Bedarf auch verlängern?\nExaminer: Ja, ganz einfach online oder per Telefon.\nStudent: Wunderbar! Danke für Ihre Hilfe und einen schönen Tag noch!\nExaminer: Sehr gern, viel Erfolg beim Deutschlernen und auf Wiedersehen!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the visitor at the counter!\nExaminer: Good day! Welcome to the city library. How can I help you?\nStudent: Good day! Today I would like to borrow two books for my German course.\nExaminer: With pleasure! Do you already have a library card with you?\nStudent: Yes, here is my library card.\nExaminer: Thank you! I will scan your card and books briefly. Which books did you choose?\nStudent: A simple German dictionary and an A1 reading book.\nExaminer: A very good choice! Would you also like to take a listening CD with you?\nStudent: Oh yes, gladly! Where can I find the CDs?\nExaminer: Right over there on the second shelf on the left.\nStudent: Thanks! How long may I keep the books and the CD?\nExaminer: You can borrow everything for four weeks.\nStudent: And by when exactly do I have to return the books?\nExaminer: The return date is May twelfth. Here is your small slip with the date.\nStudent: Thank you very much! Can I also extend the loan if needed?\nExaminer: Yes, very easily online or by phone.\nStudent: Wonderful! Thank you for your help and have a nice day!\nExaminer: You are very welcome, good luck learning German and goodbye!',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-08',
    title: 'ÖSD A1 Satz 8: Arbeit, Beruf, Zeit & Terminplanung im Büro',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Arbeitsalltag (6 Themenblasen), Kopfschmerzen/Arztuntersuchung/Gymnastikkurs & Büro-Termin',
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
          'Ich arbeite im Büro / im Krankenhaus / als Verkäufer.',
          'Meine Arbeitszeit beginnt um halb neun und endet um siebzehn Uhr.',
          'Meine Kollegen sind sehr freundlich und hilfsbereit.',
          'In der Mittagspause esse ich oft einen Salat mit einer Kollegin.',
          'Nach Feierabend treibe ich Sport oder koche zu Hause.',
        ],
        usefulPhrasesEn: [
          'I work in an office / in a hospital / as a salesperson.',
          'My working hours start at eight-thirty and end at five o’clock.',
          'My colleagues are very friendly and helpful.',
          'During the lunch break I often eat a salad with a colleague.',
          'After work I do sports or cook at home.',
        ],
        images: [
          {
            id: 'set8_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Arbeit & Tagesablauf)',
            imageUrl: BUILTIN_SET_8_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Mein Beruf ...:\nVon Beruf bin ich Bürokaufmann. Ich arbeite in einer kleinen Firma im Bereich Kundenservice.\n\n• Arbeitszeit?:\nIch arbeite vierzig Stunden pro Woche von Montag bis Freitag, meistens von acht Uhr bis halb fünf.\n\n• Kollegen?:\nIn meinem Team arbeiten sechs Kolleginnen und Kollegen. Wir trinken morgens oft zusammen einen Kaffee.\n\n• Mittagspause?:\nUm zwölf Uhr habe ich dreißig Minuten Mittagspause. Dann gehe ich gern kurz an die frische Luft.\n\n• Feierabend?:\nNach Feierabend fahre ich mit der S-Bahn nach Hause, lese ein Buch oder telefoniere mit meiner Familie.\n\n• Traumberuf?:\nAls Kind war mein Traumberuf Pilot, aber heute bin ich mit meiner Arbeit am Computer sehr zufrieden.',
        sampleDialogueOrSpeechEn:
          '• My profession ...:\nBy profession I am an office clerk. I work in a small company in customer service.\n\n• Working hours?:\nI work forty hours per week from Monday to Friday, usually from eight o’clock until four-thirty.\n\n• Colleagues?:\nSix colleagues work in my team. In the morning we often drink coffee together.\n\n• Lunch break?:\nAt twelve o’clock I have a thirty-minute lunch break. Then I like getting some fresh air.\n\n• After work?:\nAfter work I take the commuter train home, read a book, or call my family.\n\n• Dream job?:\nAs a child my dream job was pilot, but today I am very happy with my computer work.',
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
          'Ich sehe eine Ärztin mit Stethoskop / ein Klemmbrett in der Praxis / zwei Frauen auf Bällen.',
          'Der junge Mann hält seinen Kopf / Die Ärztin untersucht eine Patientin.',
          'Sie sind in einer Arztpraxis / in einem hellen Sportraum.',
          'Er braucht ein Rezept / Sie besprechen die Gesundheit / Sie machen Gymnastik.',
        ],
        usefulPhrasesEn: [
          'I see a female doctor with a stethoscope / a clipboard in the clinic / two women on exercise balls.',
          'The young man is holding his head / The doctor is examining a female patient.',
          'They are in a doctor’s office / in a bright sports studio.',
          'He needs a prescription / They are discussing health / They are doing exercises.',
        ],
        images: [
          {
            id: 'set8_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_8_PHOTOS.bild1,
          },
          {
            id: 'set8_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_8_PHOTOS.bild2,
          },
          {
            id: 'set8_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_8_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Bei der Ärztin: Kopfschmerzen):\n1. Was sehen Sie? Ich sehe einen blauen Kugelschreiber, Papier auf einem Tisch, ein Stethoskop und eine grüne Pflanze im Hintergrund.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links eine Ärztin im weißen Kittel und rechts einen jungen Mann im karierten Hemd.\n3. Wo sind diese Personen? Sie sind in einer Arztpraxis.\n4. Was machen diese Personen? Der Mann hat starke Kopfschmerzen und Stress bei der Arbeit; er hält seine Stirn und die Ärztin schreibt eine Krankschreibung oder ein Rezept.\n\nBild 2 (Untersuchung bei der Hausärztin):\n1. Was sehen Sie? Ich sehe ein braunes Klemmbrett, eine Untersuchungsliege, weiße Regale und ein großes Fenster.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Frauen: links sitzt eine Patientin im grauen T-Shirt und Jeans, rechts steht eine Ärztin im weißen Kittel mit Stethoskop.\n3. Wo sind diese Personen? Sie sind in einem ruhigen Behandlungszimmer einer Praxis.\n4. Was machen diese Personen? Die Ärztin stellt Fragen zur Gesundheit und notiert die Antworten auf dem Formular.\n\nBild 3 (Gesundheitskurs / Gymnastik):\n1. Was sehen Sie? Ich sehe zwei blaue Gymnastikbälle, weiße Säulen und draußen grüne Bäume vor den großen Fenstern.\n2. Wie viele Personen sehen Sie? Ich sehe zwei schwangere Frauen in bunter Sportkleidung (gelbes und grünes Top).\n3. Wo sind diese Personen? Sie sind in einem hellen Fitness- oder Gesundheitskursraum.\n4. Was machen diese Personen? Sie sitzen auf den Bällen, machen leichte Übungen für den Rücken und unterhalten sich freundlich.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (At the Doctor with Headache):\n1. What do you see? I see a blue pen, paperwork on a desk, a stethoscope, and a green plant in the background.\n2. How many people do you see? I see two people: on the left a female doctor in a white coat and on the right a young man in a plaid shirt.\n3. Where are these people? They are at a medical clinic.\n4. What are these people doing? The man has a bad headache from work stress; he holds his forehead while the doctor writes a note or prescription.\n\nPicture 2 (Check-up with the Family Doctor):\n1. What do you see? I see a brown clipboard, an examination bench, white shelves, and a large window.\n2. How many people do you see? I see two women: on the left sits a patient in a gray T-shirt and jeans, and on the right stands a doctor in a white coat with a stethoscope.\n3. Where are these people? They are inside a quiet examination room.\n4. What are these people doing? The doctor asks health questions and writes down notes on her form.\n\nPicture 3 (Health & Exercise Class):\n1. What do you see? I see two blue exercise balls, white pillars, and green trees outside the large windows.\n2. How many people do you see? I see two pregnant women wearing athletic tops (yellow and light green).\n3. Where are these people? They are inside a bright fitness or health class studio.\n4. What are these people doing? They sit on the exercise balls, do gentle posture exercises, and chat happily.',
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
          'Guten Morgen! Wollen wir unseren Termin für Mittwoch besprechen?',
          'Wann hast du am Dienstag oder Donnerstag Zeit?',
          'Um zehn Uhr passt es mir sehr gut.',
          'Möchtest du noch eine Tasse Kaffee?',
          'Ich schreibe den Termin gleich in den Kalender.',
        ],
        usefulPhrasesEn: [
          'Good morning! Shall we discuss our appointment for Wednesday?',
          'When do you have time on Tuesday or Thursday?',
          'Ten o’clock suits me very well.',
          'Would you like another cup of coffee?',
          'I will write the appointment into the calendar right away.',
        ],
        images: [
          {
            id: 'set8_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Büro-Termin)',
            imageUrl: BUILTIN_SET_8_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte der Kollege links sein!\nExaminer: Guten Morgen! Hast du heute kurz Zeit für unseren Wochenplan?\nStudent: Guten Morgen, Anna! Ja, natürlich, setz dich gern. Möchtest du einen Kaffee?\nExaminer: Ja, sehr gerne! Wann haben wir diese Woche unsere Team-Besprechung?\nStudent: Normalerweise am Dienstag um 10 Uhr, aber am Dienstag habe ich einen Termin beim Kunden.\nExaminer: Verstehe. Geht es auch am Mittwochvormittag oder am Donnerstag?\nStudent: Am Mittwoch bin ich von 9 bis 11 Uhr frei. Passt dir 10 Uhr am Mittwoch?\nExaminer: Mittwoch um 10 Uhr passt perfekt! Wie lange dauert das Gespräch?\nStudent: Ungefähr eine Stunde, bis 11 Uhr. In welchem Raum treffen wir uns?\nExaminer: In Raum 3 im zweiten Stock — dort ist es ruhig.\nStudent: Super! Soll ich die Berichte auf dem Laptop mitbringen?\nExaminer: Ja bitte, das wäre sehr hilfreich. Um 12:30 Uhr machen wir dann zusammen Mittagspause, einverstanden?\nStudent: Sehr gute Idee! Wo wollen wir essen gehen?\nExaminer: Vielleicht beim Italiener gegenüber, dort gibt es frische Pasta.\nStudent: Perfekt! Ich trage alles sofort in unseren Kalender ein.\nExaminer: Danke schön, Lukas! Dann sehen wir uns später nach dem Mittagessen.\nStudent: Bis später!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the colleague on the left!\nExaminer: Good morning! Do you have a brief moment today for our weekly schedule?\nStudent: Good morning, Anna! Yes, of course, feel free to sit down. Would you like a coffee?\nExaminer: Yes, gladly! When do we have our team meeting this week?\nStudent: Normally on Tuesday at 10:00 AM, but on Tuesday I have a client appointment.\nExaminer: I understand. Does Wednesday morning or Thursday work instead?\nStudent: On Wednesday I am free from 9 to 11 AM. Does 10:00 AM on Wednesday suit you?\nExaminer: Wednesday at 10:00 AM works perfectly! How long will the meeting take?\nStudent: About an hour, until 11:00 AM. Which room are we meeting in?\nExaminer: In Room 3 on the second floor — it is quiet there.\nStudent: Great! Should I bring the reports on the laptop?\nExaminer: Yes please, that would be very helpful. Then at 12:30 PM we can take lunch together, agreed?\nStudent: Very good idea! Where should we go to eat?\nExaminer: Maybe at the Italian place across the street, they have fresh pasta.\nStudent: Perfect! I will enter everything into our calendar right away.\nExaminer: Thank you, Lukas! See you later after lunch then.\nStudent: See you later!',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-09',
    title: 'ÖSD A1 Satz 9: Einkaufen, Preise & Ein Paket auf der Post aufgeben',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Stadt & Einkauf (6 Themenblasen), Kleidung/Schuhe/Elektronik & Paket versenden',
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
          'Ich kaufe zweimal pro Woche im Supermarkt in meiner Straße ein.',
          'Ich vergleiche gern Preise und zahle meistens mit Karte.',
          'Am liebsten trage ich eine bequeme Jeans und einen Pullover.',
          'Für meine Freunde kaufe ich oft Bücher oder Blumen als Geschenk.',
          'In meiner Stadt gibt es viele kleine Läden, eine Post und Cafés.',
        ],
        usefulPhrasesEn: [
          'I shop twice a week at the supermarket on my street.',
          'I like comparing prices and usually pay by card.',
          'I prefer wearing comfortable jeans and a sweater.',
          'For my friends I often buy books or flowers as a gift.',
          'In my city there are many small shops, a post office, and cafés.',
        ],
        images: [
          {
            id: 'set9_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Einkaufen & Stadt)',
            imageUrl: BUILTIN_SET_9_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Einkaufen?:\nAm Samstagmorgen kaufe ich gern Lebensmittel auf dem Markt und im Supermarkt ein. Ich schreibe immer vorher einen Einkaufszettel.\n\n• Geld & Preise?:\nIch achte auf gute Preise, aber frisches Obst und Gemüse sind mir sehr wichtig. Oft bezahle ich mit der Bankkarte.\n\n• Kleidung?:\nIm Alltag trage ich gern eine Jeansjacke, T-Shirts und bequeme Schuhe. Im Winter brauche ich einen warmen Mantel.\n\n• Geschenke?:\nZum Geburtstag schenke ich meinen Eltern gern Pralinen, ein schönes Fotoalbum oder ein Buch.\n\n• Supermarkt?:\nDer Supermarkt gegenüber hat bis zwanzig Uhr geöffnet. Dort kaufe ich Brot, Milch, Äpfel und Mineralwasser.\n\n• In meiner Stadt ...:\nIn meiner Stadt ist alles sehr nah: Es gibt eine Bäckerei, eine Apotheke, eine Postfiliale und einen großen Park.',
        sampleDialogueOrSpeechEn:
          '• Shopping?:\nOn Saturday mornings I like shopping for groceries at the market and supermarket. I always write a shopping list beforehand.\n\n• Money & prices?:\nI pay attention to good prices, though fresh fruit and vegetables are very important to me. I often pay by bank card.\n\n• Clothing?:\nIn everyday life I like wearing a denim jacket, T-shirts, and comfortable shoes. In winter I need a warm coat.\n\n• Gifts?:\nFor birthdays I like giving my parents chocolates, a nice photo album, or a book.\n\n• Supermarket?:\nThe supermarket across the street is open until 8:00 PM. There I buy bread, milk, apples, and mineral water.\n\n• In my city ...:\nIn my city everything is very close: there is a bakery, a pharmacy, a post office, and a large park.',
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
          'Ich sehe zwei karierte Hemden / rote Sessel und Schuhkartons / Handys und ein Tablet.',
          'Die Verkäuferin zeigt dem Kunden ein blaues oder ein grünes Hemd / einen Turnschuh.',
          'Sie sind in einem Kleidungsgeschäft / in einem Schuhgeschäft / in einem Technikladen.',
          'Sie suchen neue Kleidung aus / probieren Schuhe an / vergleichen Smartphones.',
        ],
        usefulPhrasesEn: [
          'I see two plaid shirts / red armchairs and shoe boxes / mobile phones and a tablet.',
          'The saleswoman shows the customer a blue or a green shirt / a sneaker.',
          'They are in a clothing store / in a shoe store / in an electronics shop.',
          'They are picking out new clothes / trying on shoes / comparing smartphones.',
        ],
        images: [
          {
            id: 'set9_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_9_PHOTOS.bild1,
          },
          {
            id: 'set9_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_9_PHOTOS.bild2,
          },
          {
            id: 'set9_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_9_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Im Kleidungsgeschäft):\n1. Was sehen Sie? Ich sehe zwei karierte Hemden (ein blaues und ein grünes) mit Preisschildern auf Bügeln und viele Kleiderständer.\n2. Wie viele Personen sehen Sie? Ich sehe zwei junge Personen: links eine lächelnde Verkäuferin und rechts einen Mann im lila T-Shirt mit grauer Tasche.\n3. Wo sind diese Personen? Sie sind in einem hellen Kleidungsgeschäft.\n4. Was machen diese Personen? Der Mann möchte ein Hemd kaufen, und die Verkäuferin zeigt ihm zwei Farben zur Auswahl.\n\nBild 2 (Im Schuhgeschäft):\n1. Was sehen Sie? Ich sehe zwei rote Sessel, mehrere Paar Schuhe auf dem Boden und bunte Schuhkartons.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links sitzt ein Mann mit Bart und grauer Mütze im Sessel, rechts steht eine Verkäuferin im schwarzen Pullover.\n3. Wo sind diese Personen? Sie sind in einem Schuhgeschäft.\n4. Was machen diese Personen? Der Mann probiert neue Schuhe an, und die Verkäuferin reicht ihm einen grauen Turnschuh.\n\nBild 3 (Im Elektronikgeschäft):\n1. Was sehen Sie? Ich sehe ein weißes Tablet, ein Handy und im Hintergrund viele bunte Handyhüllen in Regalen.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: links einen Mann mit Brille im hellblauen Hemd und rechts eine blonde Frau im gestreiften Pullover.\n3. Wo sind diese Personen? Sie sind in einem Handy- und Elektronikgeschäft.\n4. Was machen diese Personen? Sie schauen zusammen auf das Tablet und das Smartphone und vergleichen Preise und Funktionen.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (At the Clothing Store):\n1. What do you see? I see two plaid shirts (one blue and one green) with price tags on hangers and clothing racks.\n2. How many people do you see? I see two young people: on the left a smiling female sales assistant, and on the right a man in a purple polo shirt carrying a gray shoulder bag.\n3. Where are these people? They are inside a bright clothing shop.\n4. What are these people doing? The man wants to buy a shirt, and the clerk holds up two colors for him to choose from.\n\nPicture 2 (At the Shoe Store):\n1. What do you see? I see two red armchairs, several pairs of shoes on the floor, and stacked shoe boxes.\n2. How many people do you see? I see two people: on the left a bearded man wearing a flat cap sitting in the chair, and on the right a female assistant in a black sweater.\n3. Where are these people? They are inside a shoe store.\n4. What are these people doing? The man is trying on shoes, and the assistant hands him a sneaker.\n\nPicture 3 (At the Electronics Store):\n1. What do you see? I see a white tablet, a smartphone, and shelves of colorful phone cases in the background.\n2. How many people do you see? I see two people: on the left a man with glasses in a light blue shirt, and on the right a blonde woman in a striped sweater.\n3. Where are these people? They are in a mobile phone and electronics store.\n4. What are these people doing? They look together at the tablet and smartphone, comparing prices and features.',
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
          'Guten Tag! Ich möchte gern dieses Paket und diesen Brief verschicken.',
          'Das Paket geht nach München / Wien.',
          'Wie viel kostet das Porto?',
          'Wie lange dauert die Lieferung?',
          'Kann ich bitte eine Quittung bekommen?',
        ],
        usefulPhrasesEn: [
          'Good day! I would like to send this package and this letter.',
          'The package is going to Munich / Vienna.',
          'How much is the postage?',
          'How long does the delivery take?',
          'May I please have a receipt?',
        ],
        images: [
          {
            id: 'set9_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Postfiliale)',
            imageUrl: BUILTIN_SET_9_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte die Kundin links sein!\nExaminer: Guten Tag! Was kann ich heute bei der Post für Sie tun?\nStudent: Guten Tag! Ich möchte bitte dieses Paket nach München schicken und diesen Brief aufgeben.\nExaminer: Gerne. Legen Sie das Paket bitte hier auf die Waage. Es wiegt 840 Gramm.\nStudent: Was kostet das Porto für das Paket?\nExaminer: Als normales Päckchen innerhalb Deutschlands kostet es 4,79 Euro. Möchten Sie es lieber versichert als Paket schicken?\nStudent: Ja, gern versichert, weil ein Geschenk darin ist. Wie viel kostet das dann?\nExaminer: Versichert kostet es 5,49 Euro und der Brief kostet 85 Cent.\nStudent: Das ist in Ordnung. Wann kommt das Paket ungefähr in München an?\nExaminer: In der Regel schon in zwei Werktagen, also am Donnerstag.\nStudent: Sehr gut! Haben Sie auch noch fünf Briefmarken für Postkarten für mich?\nExaminer: Natürlich! Fünf Briefmarken kosten 3,50 Euro. Soll ich Ihnen das alles zusammen berechnen?\nStudent: Ja bitte! Wie viel macht alles insgesamt?\nExaminer: Das sind zusammen 9 Euro und 84 Cent.\nStudent: Hier sind 10 Euro. Brauchen Sie meine Adresse als Absender?\nExaminer: Sie steht schon sauber auf dem Karton. Vielen Dank! Hier ist Ihre Quittung mit der Sendungsnummer.\nStudent: Vielen herzlichen Dank! Einen schönen Tag noch!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be the customer on the left!\nExaminer: Good day! What can I do for you at the post office today?\nStudent: Good day! I would like to send this parcel to Munich and mail this letter, please.\nExaminer: With pleasure. Please put the parcel here on the scale. It weighs 840 grams.\nStudent: How much is the postage for the parcel?\nExaminer: As a standard small parcel within Germany it costs 4.79 euros. Would you rather send it insured as a tracked package?\nStudent: Yes, insured please, because there is a gift inside. How much does that cost then?\nExaminer: Insured it costs 5.49 euros and the letter costs 85 cents.\nStudent: That is fine. Roughly when will the parcel arrive in Munich?\nExaminer: Normally in just two working days, so on Thursday.\nStudent: Very good! Do you also have five stamps for postcards for me?\nExaminer: Of course! Five stamps cost 3.50 euros. Should I ring everything up together for you?\nStudent: Yes, please! How much is everything in total?\nExaminer: That comes to 9 euros and 84 cents altogether.\nStudent: Here are 10 euros. Do you need my address as the sender?\nExaminer: It is already written neatly on the box. Thank you! Here is your receipt with the tracking number.\nStudent: Thank you very much! Have a nice day!',
        durationMinutes: 3,
      },
    ],
  },

  {
    serialNumber: 'OSD-A1-SP-10',
    title: 'ÖSD A1 Satz 10: Familie, Feste & Tickets an der Kinokasse kaufen',
    subtitle: 'ÖSD Zertifikat A1 — Sprechen (insgesamt ca. 10 Minuten, je 25 Punkte)',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Familie & Feiern (6 Themenblasen), Zuhause/Fernsehen/Snacks & An der Kinokasse',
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
          'Meine Familie ist ziemlich groß und wir feiern oft zusammen.',
          'Mein Geburtstag ist im Sommer — dann mache ich eine Gartenparty.',
          'Ich habe einen Bruder und eine jüngere Schwester.',
          'Am Wochenende treffe ich meine Freunde zum Essen oder im Park.',
          'Sonntags besuchen wir gern unsere Großeltern auf dem Land.',
        ],
        usefulPhrasesEn: [
          'My family is quite large and we often celebrate together.',
          'My birthday is in summer — then I throw a garden party.',
          'I have a brother and a younger sister.',
          'On the weekend I meet my friends for a meal or in the park.',
          'On Sundays we like visiting our grandparents in the countryside.',
        ],
        images: [
          {
            id: 'set10_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Themenblasen (Familie & Feste)',
            imageUrl: BUILTIN_SET_10_PHOTOS.bubbles,
          },
        ],
        sampleDialogueOrSpeech:
          '• Meine Familie ...:\nMeine Familie lebt zum Teil hier in der Stadt und meine Großeltern wohnen auf dem Land. Wir halten immer zusammen.\n\n• Geburtstag?:\nMein Geburtstag ist am siebzehnten Juli. Letztes Jahr habe ich zehn Freunde eingeladen und wir haben im Garten gegrillt.\n\n• Feste & Party?:\nIch feiere sehr gern Familienfeste mit guter Musik, leckerem Essen und selbstgemachtem Kuchen.\n\n• Geschwister?:\nIch habe eine Schwester, sie ist fünfundzwanzig Jahre alt und arbeitet als Krankenschwester.\n\n• Freunde treffen?:\nAm Freitagabend treffe ich oft meine Freunde in der Stadt. Wir essen zusammen oder gehen ins Kino.\n\n• Sonntags ...:\nAm Sonntag stehe ich etwas später auf, koche ein großes Mittagessen für die Familie und mache nachmittags einen Spaziergang.',
        sampleDialogueOrSpeechEn:
          '• My family ...:\nPart of my family lives here in the city and my grandparents live in the countryside. We always stick together.\n\n• Birthday?:\nMy birthday is on the seventeenth of July. Last year I invited ten friends and we had a barbecue in the garden.\n\n• Celebrations & parties?:\nI really love celebrating family events with good music, delicious food, and homemade cake.\n\n• Siblings?:\nI have one sister; she is twenty-five years old and works as a nurse.\n\n• Meeting friends?:\nOn Friday evening I often meet my friends in the city. We eat together or go to the cinema.\n\n• On Sundays ...:\nOn Sunday I get up a bit later, cook a big lunch for the family, and go for a walk in the afternoon.',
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
          'Ich sehe zwei Freundinnen auf dem Sofa / einen großen Fernseher / Regale mit Snacks.',
          'Die Freunde reden zusammen bei einer Tasse Kaffee / schauen einen Film im Wohnzimmer.',
          'Sie sind im hellen Wohnzimmer zu Hause / im Supermarkt vor den Regalen.',
          'Sie verbringen Freizeit zusammen / sehen fern / kaufen Chips für den Abend.',
        ],
        usefulPhrasesEn: [
          'I see two female friends on the sofa / a large television / shelves with snacks.',
          'The friends talk together over a cup of coffee / watch a movie in the living room.',
          'They are at home in the bright living room / in the supermarket in front of the shelves.',
          'They spend free time together / watch TV / buy chips for the evening.',
        ],
        images: [
          {
            id: 'set10_aufgabe2_bild1',
            number: 1,
            label: 'Bild 1',
            imageUrl: BUILTIN_SET_10_PHOTOS.bild1,
          },
          {
            id: 'set10_aufgabe2_bild2',
            number: 2,
            label: 'Bild 2',
            imageUrl: BUILTIN_SET_10_PHOTOS.bild2,
          },
          {
            id: 'set10_aufgabe2_bild3',
            number: 3,
            label: 'Bild 3',
            imageUrl: BUILTIN_SET_10_PHOTOS.bild3,
          },
        ],
        sampleDialogueOrSpeech:
          'Bild 1 (Freundinnen auf dem Sofa):\n1. Was sehen Sie? Ich sehe ein großes graues Sofa mit Kissen, ein großes Fenster, einen kleinen Tisch mit einer roten Tasse, ein Buch und ein Tablet.\n2. Wie viele Personen sehen Sie? Ich sehe zwei junge Frauen: links sitzt eine Frau mit lockigen Haaren im gelb-karierten Hemd und rechts eine Frau im schwarz-weiß karierten Hemd.\n3. Wo sind diese Personen? Sie sitzen zu Hause im hellen Wohnzimmer.\n4. Was machen diese Personen? Sie treffen sich in ihrer Freizeit, trinken etwas und unterhalten sich sehr lebendig.\n\nBild 2 (Fernsehen im Wohnzimmer):\n1. Was sehen Sie? Ich sehe ein graues Sofa, einen blauen Teppich, eine Wanduhr, weiße Schränke und einen großen Fernseher mit einem Bild von Pyramiden.\n2. Wie viele Personen sehen Sie? Ich sehe zwei Personen: eine junge Frau im rosa Hemd mit Fernbedienung und einen Mann im weißen T-Shirt und dunklen Hosen.\n3. Wo sind diese Personen? Sie sitzen am Abend zu Hause in ihrem Wohnzimmer.\n4. Was machen diese Personen? Sie entspannen sich nach der Arbeit auf dem Sofa und schauen gemeinsam einen Reisefilm im Fernsehen an.\n\nBild 3 (Snacks im Geschäft aussuchen):\n1. Was sehen Sie? Ich sehe viele Regale voller bunte Tüten mit Chips und Snacks in einem hellen Laden.\n2. Wie viele Personen sehen Sie? Ich sehe zwei junge Frauen: links eine Frau mit roten Haaren in einem gemusterten Kleid, rechts eine Frau im weißen Top.\n3. Wo sind diese Personen? Sie sind in einem Supermarkt vor dem Snack-Regal.\n4. Was machen diese Personen? Sie kaufen zusammen Chips und Snacks für eine Party oder einen Filmabend ein.',
        sampleDialogueOrSpeechEn:
          'Picture 1 (Friends on the Sofa):\n1. What do you see? I see a large gray sofa with pillows, a bright window, a coffee table with a red mug, a book, and a tablet.\n2. How many people do you see? I see two young women: on the left a woman with curly hair wearing an amber plaid shirt, and on the right a woman in a black-and-white plaid shirt.\n3. Where are these people? They are sitting at home in a bright living room.\n4. What are these people doing? They are spending free time together, having a warm drink, and chatting animatedly.\n\nPicture 2 (Watching TV at Home):\n1. What do you see? I see a gray sofa, a blue rug, a wall clock, white cabinets, and a large flat-screen TV showing pyramids.\n2. How many people do you see? I see two people: a young woman in a pale pink shirt holding the remote control and a man in a white T-shirt and dark pants.\n3. Where are these people? They are sitting at home in their modern living room.\n4. What are these people doing? They are relaxing on the sofa together and watching a travel documentary or film on TV.\n\nPicture 3 (Choosing Snacks at the Store):\n1. What do you see? I see metal shelves stocked with colorful bags of chips and snacks inside a bright store.\n2. How many people do you see? I see two young women: on the left a woman with reddish-brown hair in a patterned top, and on the right a woman in a white sleeveless top.\n3. Where are these people? They are in a supermarket in front of the snack aisle.\n4. What are these people doing? They are choosing chips and snacks together for a party or movie night.',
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
          'Guten Abend! Wir möchten gern zwei Karten für den Film um 20 Uhr kaufen.',
          'Haben Sie noch zwei Plätze in der Mitte frei?',
          'Wie viel kostet eine Eintrittskarte?',
          'Wir nehmen auch noch eine Tüte Popcorn und zwei Cola, bitte.',
          'Kann ich zusammen mit Karte bezahlen?',
        ],
        usefulPhrasesEn: [
          'Good evening! We would like to buy two tickets for the movie at 8 p.m.',
          'Do you still have two seats available in the middle?',
          'How much does one admission ticket cost?',
          'We will also take a bag of popcorn and two colas, please.',
          'Can I pay together by card?',
        ],
        images: [
          {
            id: 'set10_aufgabe3_rollenspiel',
            label: 'Aufgabe 3 — Alltagssituation (Kinokasse)',
            imageUrl: BUILTIN_SET_10_PHOTOS.rollenspiel,
          },
        ],
        sampleDialogueOrSpeech:
          'Examiner: Welche Person möchten Sie sein?\nStudent: Ich möchte einer der beiden Freunde links sein!\nExaminer: Guten Abend und herzlich willkommen im Kino! Für welchen Film möchten Sie Karten kaufen?\nStudent: Guten Abend! Wir hätten gern zwei Karten für die Komödie im Saal 3.\nExaminer: Sehr gerne! Möchten Sie die Vorstellung um 18:30 Uhr oder um 20:15 Uhr sehen?\nStudent: Um 20:15 Uhr passt uns am besten. Haben Sie noch zwei schöne Plätze in der Mitte?\nExaminer: Ja, in Reihe 7 sind Platz 10 und Platz 11 frei. Gefällt Ihnen das?\nStudent: Perfekt, die nehmen wir! Wie viel kostet eine Karte, bitte?\nExaminer: Eine Karte kostet 11 Euro, also kosten zwei Karten zusammen 22 Euro.\nStudent: Alles klar. Können wir hier gleich auch Popcorn und Getränke kaufen?\nExaminer: Natürlich! Eine mittlere Portion Popcorn kostet 5,50 Euro. Möchten Sie süßes oder salziges Popcorn?\nStudent: Süßes Popcorn, bitte, und noch zwei Flaschen Wasser oder Apfelsaft.\nExaminer: Gerne, hier sind zwei Flaschen Apfelsaft. Das macht alles zusammen 32 Euro.\nStudent: Kann ich alles zusammen mit meiner Bankkarte zahlen?\nExaminer: Ja, sehr gern. Bitte halten Sie die Karte kurz hier an das Lesegerät.\nStudent: Danke schön! Wann beginnt der Film genau und welcher Saal ist es?\nExaminer: Saal 3 im ersten Stock, der Einlass beginnt in fünfzehn Minuten. Ich wünsche Ihnen viel Spaß beim Film!\nStudent: Vielen Dank! Einen schönen Abend noch!',
        sampleDialogueOrSpeechEn:
          'Examiner: Which person would you like to be?\nStudent: I would like to be one of the two friends on the left!\nExaminer: Good evening and welcome to the cinema! Which movie would you like to buy tickets for?\nStudent: Good evening! We would like two tickets for the comedy in Hall 3, please.\nExaminer: Gladly! Would you like the 6:30 PM or the 8:15 PM showing?\nStudent: 8:15 PM suits us best. Do you still have two nice seats in the middle?\nExaminer: Yes, in Row 7 seats 10 and 11 are free. Does that work for you?\nStudent: Perfect, we will take those! How much does one ticket cost, please?\nExaminer: One ticket costs 11 euros, so two tickets come to 22 euros together.\nStudent: Got it. Can we also buy popcorn and drinks right here?\nExaminer: Of course! A medium popcorn costs 5.50 euros. Would you like sweet or salted popcorn?\nStudent: Sweet popcorn please, plus two bottles of water or apple juice.\nExaminer: Certainly, here are two bottles of apple juice. Everything comes to 32 euros in total.\nStudent: Can I pay for everything together with my bank card?\nExaminer: Yes, with pleasure. Please tap your card on the reader right here.\nStudent: Thank you! When exactly does the movie start and which hall is it?\nExaminer: Hall 3 on the first floor; doors open in fifteen minutes. Have a great time at the movie!\nStudent: Thank you very much! Have a nice evening!',
        durationMinutes: 3,
      },
    ],
  },
  ...OSD_EXAM_SETS_11_TO_20,
];

export const ALL_EXAM_SETS: ExamSet[] = [...OSD_EXAM_SETS];

export function updateSingleExamTitleAndTheme(
  exam: ExamSet,
  newTitle: string,
  newTheme: string
): ExamSet {
  return {
    ...exam,
    title: newTitle.trim() || exam.title,
    theme: newTheme.trim() || exam.theme,
  };
}
