import { ExamSet } from '../types/exam';
import {
  renderAufgabe1BubblesPngDataUrl,
  renderA2PlanningGridPngDataUrl,
} from '../services/osdVisualEngine';

const A2_TEIL1_INSTRUCTION_DE =
  'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 5 der 6 Themen aus und sprechen Sie darüber. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen dazu auch Fragen stellen.';

const A2_TEIL1_INSTRUCTION_EN =
  'Situation: Your conversation partner would like to get to know you. Choose 5 of the 6 topics and talk about them in connected sentences. Your conversation partner may also ask you follow-up questions.';

export const OSD_A2_EXAM_SETS: ExamSet[] = [
  // ============================================================================
  // A2 SET 1: Persönliches Kennenlernen & Ausflug Deutschkurs (Verbatim Official)
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-01',
    level: 'A2',
    title: 'A2 Satz 1: Sich vorstellen & Ausflug Deutschkurs',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Sich vorstellen (Beruf, Musik, Sprachen, Reisen, Sport, Familie) & Ausflug Deutschkurs',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Meine Muttersprache ist ..., aber ich spreche auch ein bisschen ...',
          'Ich arbeite seit drei Jahren bei ... und meine Arbeit gefällt mir sehr gut.',
          'Zweimal pro Woche gehe ich ins Fitnessstudio, weil Sport wichtig ist.',
          'Ich liebe es, neue Städte zu besichtigen.',
          'Am liebsten höre ich ..., weil sie mich nach der Arbeit entspannt.',
          'Wir verstehen uns sehr gut und verbringen gerne Zeit zusammen.',
        ],
        usefulPhrasesEn: [
          'My native language is ..., but I also speak a little ...',
          'I have been working at ... for three years and I really like my job.',
          'Twice a week I go to the gym because sports are important.',
          'I love visiting / sightseeing in new cities.',
          'I like listening to ... best because it relaxes me after work.',
          'We get along very well and enjoy spending time together.',
        ],
        images: [
          {
            id: 'a2_set1_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: '/assets/aistudio/1796829499331_22827746.jpg',
          },
        ],
        sampleDialogueOrSpeech: `• Beruf?:
Ich bin Elektriker. Ich arbeite bei Ford. Meine Arbeit gefällt mir sehr gut. Dort arbeite ich mit vielen Kollegen zusammen.

• Sprachen?:
Meine Muttersprache ist Türkisch. Aber ich kann auch ein bisschen Deutsch und Englisch sprechen. Ich lerne seit zwei Jahren Deutsch. Es macht mir Spaß, neue Sprachen zu lernen.

• ... mache gern ...:
Ich mache gern Sport. Zweimal pro Woche gehe ich ins Fitnessstudio. Sport ist wichtig für meine Gesundheit.

• Reisen?:
Ich reise gerne. Ich liebe es, neue Städte zu besichtigen. In meiner Freizeit besuche ich gerne interessante Orte und Sehenswürdigkeiten.

• Familie?:
Ich habe eine kleine Familie. Ich habe eine jüngere Schwester und wohne mit meinen Eltern zusammen. Wir verstehen uns sehr gut und verbringen gerne Zeit zusammen.

• Musik?:
Ich höre gerne Musik. Am liebsten höre ich romantische und türkische Musik. Musik entspannt mich nach der Arbeit.

• Mögliche Frage 1 — Wohin reisen Sie gerne?:
Ich reise gerne in die Türkei. Dort ist das Wetter sehr schön und die Menschen sind sehr nett.

• Mögliche Frage 2 — Seit wann arbeiten Sie?:
Ich arbeite seit drei Jahren bei Ford.

• Mögliche Frage 3 — Sie haben eine jüngere Schwester? Wo wohnt Ihre Familie?:
Ja, ich habe eine jüngere Schwester. Meine Familie wohnt in meiner Nähe, etwa drei Kilometer von mir entfernt. Wir wohnen in derselben Stadt.

• Mögliche Frage 4 — Sind Sie verheiratet?:
Nein, ich bin nicht verheiratet.

• Mögliche Frage 5 — Haben Sie Hobbys?:
Ja, ich habe viele Hobbys. Ich höre Musik und reise gerne.

• Mögliche Frage 6 — Wie oft besuchen Sie Ihre Familie?:
Ich wohne mit meinen Eltern zusammen und meine Schwester besucht uns fast jedes Wochenende.`,
        sampleDialogueOrSpeechEn: `• Profession?:
I am an electrician. I work at Ford. I really enjoy my job. There I work together with many colleagues.

• Languages?:
My native language is Turkish. However, I can also speak a little German and English. I have been learning German for two years. I enjoy learning new languages.

• ... like doing ...:
I like doing sports. Twice a week I go to the gym. Sport is important for my health.

• Traveling?:
I like traveling. I love sightseeing in new cities. In my free time, I like visiting interesting places and sights.

• Family?:
I have a small family. I have a younger sister and I live together with my parents. We get along very well and enjoy spending time together.

• Music?:
I like listening to music. Most of all, I listen to romantic and Turkish music. Music relaxes me after work.

• Follow-Up Question 1 — Where do you like to travel?:
I like traveling to Turkey. The weather is very nice there and the people are very kind.

• Follow-Up Question 2 — Since when have you been working?:
I have been working at Ford for three years.

• Follow-Up Question 3 — You have a younger sister? Where does your family live?:
Yes, I have a younger sister. My family lives near me, about three kilometers away from me. We live in the same city.

• Follow-Up Question 4 — Are you married?:
No, I am not married.

• Follow-Up Question 5 — Do you have hobbies?:
Yes, I have many hobbies. I listen to music and I like traveling.

• Follow-Up Question 6 — How often do you visit your family?:
I live together with my parents, and my sister visits us almost every weekend.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner planen für die Teilnehmerinnen und Teilnehmer Ihres Deutschkurses einen Ausflug. Sie haben sich dazu Fragen notiert. Besprechen Sie die Fragen mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner.',
        instructionEn:
          'Situation: You and your conversation partner are planning an excursion for the participants of your German course. You have noted down questions for this. Discuss the questions with your conversation partner.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wohin? (aufs Land? / in eine Stadt? / an einen See?)',
          'Wann? (Tag / Monat / Uhrzeit)',
          'Wie reisen? (Zug / Bus / Fahrrad)',
          'Was mitnehmen? (Picknick / Musikinstrument / noch etwas?)',
        ],
        usefulPhrases: [
          'Sollen wir zusammen einen Ausflug machen?',
          'Ich denke, wir können aufs Land fahren.',
          'Was denkst du? / Hast du einen Vorschlag?',
          'Ich glaube, Samstag ist am besten. Oder?',
          'Ja, das hört sich gut an!',
          'Ich schlage vor, dass wir Orangensaft und Wasser mitnehmen.',
        ],
        usefulPhrasesEn: [
          'Should we go on an excursion together?',
          'I think we can drive/go to the countryside.',
          'What do you think? / Do you have a suggestion?',
          'I believe Saturday is best. Right?',
          'Yes, that sounds good!',
          'I suggest that we take orange juice and water with us.',
        ],
        images: [
          {
            id: 'a2_set1_aufgabe2_ausflug',
            number: 1,
            label: 'Ausflug Deutschkurs — Planungsraster',
            imageUrl: '/assets/aistudio/Screenshot_20261209-133058_de8b15a8.jpg',
          },
        ],
        sampleDialogueOrSpeech: `A: Unser Deutschkurs ist zu Ende. Sollen wir zusammen einen Ausflug machen?
B: Ja, das ist eine tolle Idee. Wohin denn?
A: Ich denke, wir können aufs Land fahren.
B: Okay, wir können aufs Land fahren. Was denkst du? Was können wir dort machen?
A: Ich finde, das ist eine gute Idee. Wir können vielleicht auf einen Bauernhof gehen und uns ein bisschen entspannen.
B: Wann hast du Zeit?
A: Ich weiß es nicht genau. Hast du einen Vorschlag? Wann hast du Zeit?
B: Ich habe immer Zeit. Aber wir wollen den Ausflug mit unserer ganzen Gruppe machen. Ich glaube, Samstag ist am besten. Oder?
A: Ja, das finde ich auch. Am Wochenende haben alle Zeit.
B: Um wie viel Uhr treffen wir uns?
A: Ich denke, 8 Uhr morgens ist eigentlich ideal.
B: Gut. Dann fahren wir zusammen los. Wie fahren wir denn? Hast du eine Idee?
A: Ich weiß es nicht. Ich habe noch keinen Plan. Vielleicht mit dem Bus?
B: Ja, das hört sich gut an. Wir fahren mit dem Bus.
A: Was nehmen wir mit?
B: Gute Frage. Vielleicht etwas zu essen für die Busfahrt. Was sollen wir mitnehmen?
A: Wir können Hamburger und Obst mitnehmen.
B: Und was nehmen wir zum Trinken mit?
A: Ich schlage vor, dass wir Orangensaft und Wasser mitnehmen.
B: Brauchen wir sonst noch etwas? Vielleicht Musik, ein Musikinstrument oder einen Fußball?
A: Ich kann leider kein Instrument spielen. Aber ich kann einen Fußball mitbringen.
B: Ja, okay. Sehr gut. Was können wir sonst noch auf dem Land machen?
A: Wir können wandern und ein bisschen Fußball spielen.
B: Super! Ich freue mich schon auf Samstag.
A: Ich auch. Bis Samstag!
B: Bis Samstag! Tschüss.`,
        sampleDialogueOrSpeechEn: `A: Our German course is coming to an end. Should we take a trip together?
B: Yes, that is a great idea. Where to, then?
A: I think we can go to the countryside.
B: Okay, we can go to the countryside. What do you think? What can we do there?
A: I think that's a good idea. Maybe we can go to a farm and relax a little bit.
B: When do you have time?
A: I don't know for sure. Do you have a suggestion? When are you free?
B: I always have time. But we want to do the trip with our whole group. I think Saturday is best. Don't you?
A: Yes, I think so too. Everyone has time on the weekend.
B: What time shall we meet?
A: I think 8 o'clock in the morning is actually ideal.
B: Good. Then we'll set off together. How are we traveling? Do you have an idea?
A: I don't know. I don't have a plan yet. Maybe by bus?
B: Yes, that sounds good. We'll go by bus.
A: What are we taking with us?
B: Good question. Maybe something to eat for the bus ride. What should we bring?
A: We can take hamburgers and fruit with us.
B: And what are we bringing to drink?
A: I suggest that we bring orange juice and water.
B: Do we need anything else? Maybe music, a musical instrument, or a soccer ball?
A: Unfortunately I can't play an instrument. But I can bring a soccer ball.
B: Yes, okay. Very good. What else can we do in the countryside?
A: We can go hiking and play a little soccer.
B: Awesome! I am already looking forward to Saturday.
A: Me too. See you Saturday!
B: See you Saturday! Bye.`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 2: Sich vorstellen & Familienfest (Verbatim User Solution)
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-02',
    level: 'A2',
    title: 'A2 Satz 2: Sich vorstellen & Familienfest',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Wohnen, Essen, Sprachen, Wochenende, Freunde & Familienfest planen',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ich wohne seit ... in einer hellen Wohnung im Zentrum.',
          'Am liebsten esse ich ..., weil es frisch und gesund ist.',
          'Am Wochenende treffe ich oft Freunde oder gehe im Park spazieren.',
          'Seit einem Jahr besuche ich einen Deutschkurs am Abend.',
          'In meiner Freizeit koche ich gerne für meine Familie.',
          'Wir kennen uns schon lange und helfen einander immer.',
        ],
        usefulPhrasesEn: [
          'I have been living in a bright apartment in the center for ...',
          'I like eating ... best because it is fresh and healthy.',
          'On weekends I often meet friends or go for a walk in the park.',
          'For one year I have been attending a German course in the evening.',
          'In my free time I like cooking for my family.',
          'We have known each other for a long time and always help each other.',
        ],
        images: [
          {
            id: 'a2_set2_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Wohnort?',
              'Essen & Trinken?',
              'Sprachen?',
              'Wochenende?',
              '... mache gern ...',
              'Freunde?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Wohnort?:
Ich wohne seit drei Jahren in Graz. Meine Wohnung liegt in der Nähe vom Zentrum, deshalb kann ich zu Fuß einkaufen gehen. Die Gegend ist ruhig und es gibt viele grüne Bäume.

• Essen & Trinken?:
Ich koche jeden Abend frisch zu Hause. Am liebsten esse ich Reis mit Gemüse und Salat, weil das gesund ist. Morgens trinke ich immer eine Tasse Tee.

• Sprachen?:
Meine Muttersprache ist Arabisch, aber ich spreche auch gut Englisch und lerne jetzt Deutsch auf Niveau A2. Der Unterricht macht mir viel Spaß, besonders wenn wir Dialoge üben.

• Wochenende?:
Am Wochenende schlafe ich zuerst ein bisschen länger. Danach gehe ich auf den Markt, putze meine Wohnung und besuche meine Verwandten.

• ... mache gern ...:
In meiner Freizeit mache ich gern Fotos in der Stadt. Außerdem fahre ich bei schönem Wetter oft mit dem Fahrrad am Fluss entlang.

• Freunde?:
Ich habe drei sehr gute Freunde aus meinem Deutschkurs. Nach dem Unterricht gehen wir manchmal zusammen Kaffee trinken und sprechen auf Deutsch miteinander.

• Mögliche Frage 1 — Wie lange wohnen Sie schon dort?:
Ich wohne seit drei Jahren in dieser Wohnung und fühle mich dort sehr wohl.

• Mögliche Frage 2 — Wer kocht bei Ihnen zu Hause am meisten?:
Meistens koche ich selbst, aber am Sonntag kochen meine Schwester und ich zusammen.

• Mögliche Frage 3 — Was machen Sie mit Ihren Freunden im Sommer?:
Im Sommer machen wir oft ein Picknick im Park oder fahren gemeinsam an einen See.`,
        sampleDialogueOrSpeechEn: `• Place of residence?:
I have been living in Graz for three years. My apartment is near the center, so I can go shopping on foot. The neighborhood is quiet and there are many green trees.

• Food & Drink?:
I cook fresh at home every evening. Most of all I like eating rice with vegetables and salad because that is healthy. In the morning I always drink a cup of tea.

• Languages?:
My native language is Arabic, but I also speak good English and am now learning German at level A2. I really enjoy the classes, especially when we practice dialogues.

• Weekend?:
On the weekend I first sleep a little longer. Afterward I go to the market, clean my apartment, and visit my relatives.

• ... like doing ...:
In my free time I like taking photos in the city. In addition, when the weather is nice, I often ride my bicycle along the river.

• Friends?:
I have three very good friends from my German course. After class we sometimes go for coffee together and speak German with each other.

• Follow-Up Question 1 — How long have you been living there?:
I have been living in this apartment for three years and feel very comfortable there.

• Follow-Up Question 2 — Who cooks the most at your home?:
Mostly I cook myself, but on Sunday my sister and I cook together.

• Follow-Up Question 3 — What do you do with your friends in summer?:
In summer we often have a picnic in the park or go to a lake together.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Ihr Deutschkurs ist bald zu Ende. Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten ein Familienfest für die Teilnehmerinnen und Teilnehmer sowie ihre Familien organisieren. Besprechen Sie die Fragen in der Tabelle.',
        instructionEn:
          'Situation: Your German course is ending soon. You and your conversation partner want to organize a family celebration for the participants and their families. Discuss the questions in the table.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann? (Tag / am Vormittag / am Nachmittag)',
          'Wo? (im Haus / im Park / auf einem Spielplatz)',
          'Speisen / Getränke? (kaltes Buffet / warme Speisen / Getränke)',
          'Was mitnehmen? (Musik / Spiele / Spielzeug für die Kinder / ?)',
        ],
        usefulPhrases: [
          'Wir möchten ein Fest für die Familien organisieren. Was meinst du?',
          'Ich würde lieber am Nachmittag feiern, dann haben alle Zeit.',
          'Wenn das Wetter schlecht ist, können wir im Haus feiern.',
          'Wir können ein kaltes Buffet und warme Speisen vorbereiten.',
          'Ich kann meine Musikbox mitbringen.',
          'Dann können die Kinder spielen und die Erwachsenen sich unterhalten.',
        ],
        usefulPhrasesEn: [
          'We would like to organize a party for the families. What do you think?',
          'I would prefer to celebrate in the afternoon; then everyone has time.',
          'If the weather is bad, we can celebrate indoors.',
          'We can prepare a cold buffet and warm dishes.',
          'I can bring my music speaker.',
          'Then the children can play and the adults can chat.',
        ],
        images: [
          {
            id: 'a2_set2_aufgabe2_familienfest',
            number: 1,
            label: 'Familienfest — Planungsraster',
            imageUrl: '/assets/aistudio/Screenshot_20261208-210517_dd540f40.jpg',
          },
        ],
        sampleDialogueOrSpeech: `A: Unser Deutschkurs ist bald zu Ende. Wir möchten ein Fest für die Familien unserer Kolleginnen und Kollegen organisieren. Was meinst du?
B: Ja, das finde ich eine gute Idee. Wann sollen wir das Fest machen?
A: Ich denke, am Samstag wäre es am besten. Am Vormittag oder am Nachmittag?
B: Ich würde lieber am Nachmittag feiern. Dann haben die meisten Leute Zeit. Was denkst du?
A: Ja, das passt gut. Dann machen wir das Fest am Samstag am Nachmittag.
B: Und wo wollen wir das Fest machen? Bei jemandem zu Hause oder lieber im Park?
A: Ich finde, der Park ist eine gute Idee. Dort haben die Kinder viel Platz zum Spielen.
B: Ja, das gefällt mir. Wenn das Wetter schlecht ist, können wir das Fest vielleicht im Haus machen.
A: Genau. Was sollen wir zum Essen und Trinken vorbereiten?
B: Wir können ein kaltes Buffet machen. Zum Beispiel Salat, Käse, Brot und Obst.
A: Gute Idee! Aber ich denke, warme Speisen sind auch schön. Wir können vielleicht Würstchen und Gemüse machen.
B: Ja, das klingt gut. Und natürlich brauchen wir auch Getränke.
A: Wir nehmen Wasser, Saft und vielleicht Cola mit. Das ist genug, oder?
B: Ja, ich denke schon. Was sollen wir noch mitnehmen?
A: Wir brauchen Musik. Ich kann meine Musikbox mitbringen.
B: Super! Für die Kinder brauchen wir auch Spiele und Spielzeug. Was können wir mitnehmen?
A: Wir können einen Ball, ein paar Spiele und Spielzeug für die kleinen Kinder mitbringen.
B: Das ist eine gute Idee. Dann können die Kinder zusammen spielen und die Erwachsenen können sich unterhalten.
A: Genau. Dann haben wir alles geplant. Samstag am Nachmittag im Park, Essen, Getränke, Musik und Spiele für die Kinder.
B: Super! Ich freue mich schon auf unser Familienfest.
A: Ich mich auch. Das wird bestimmt ein schöner Tag!
B: Ja, bestimmt. Bis Samstag!`,
        sampleDialogueOrSpeechEn: `A: Our German course will soon be over. We would like to organize a celebration for the families of our colleagues/classmates. What do you think?
B: Yes, I think that is a good idea. When should we hold the celebration?
A: I think Saturday would be best. In the morning or in the afternoon?
B: I would prefer to celebrate in the afternoon. Then most people have time. What do you think?
A: Yes, that works well. Then we'll have the celebration on Saturday afternoon.
B: And where do we want to hold the celebration? At someone's home or rather in the park?
A: I think the park is a good idea. There the children have plenty of space to play.
B: Yes, I like that. If the weather is bad, maybe we can have the party inside the house.
A: Exactly. What should we prepare to eat and drink?
B: We can make a cold buffet. For example, salad, cheese, bread, and fruit.
A: Good idea! But I think warm dishes are also nice. Maybe we can make sausages and vegetables.
B: Yes, that sounds good. And of course we also need drinks.
A: We'll bring water, juice, and maybe cola. That's enough, right?
B: Yes, I think so. What else should we bring?
A: We need music. I can bring my portable speaker.
B: Great! For the children we also need games and toys. What can we bring?
A: We can bring a ball, a few games, and toys for the small children.
B: That is a good idea. Then the children can play together and the adults can chat.
A: Exactly. Then we have planned everything: Saturday afternoon in the park, food, drinks, music, and games for the children.
B: Awesome! I am already looking forward to our family celebration.
A: Me too. It will definitely be a lovely day!
B: Yes, definitely. See you Saturday!`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 3: Abschiedsparty im Deutschkurs
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-03',
    level: 'A2',
    title: 'A2 Satz 3: Sich vorstellen & Abschiedsparty',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Heimatland, Alltag, Arbeit, Einkaufen, Zukunft & Abschiedsparty planen',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ich komme ursprünglich aus ..., einer lebendigen Stadt im Süden.',
          'Mein Alltag beginnt meistens schon um halb sieben Uhr morgens.',
          'Zurzeit arbeite ich als ... und besuche nebenbei einen Kurs.',
          'Am liebsten kaufe ich frische Lebensmittel auf dem Wochenmarkt.',
          'Nächstes Jahr möchte ich meine B1-Prüfung bestehen.',
          'Das ist mir wichtig, weil ich mich beruflich weiterentwickeln will.',
        ],
        usefulPhrasesEn: [
          'I originally come from ..., a lively city in the south.',
          'My daily routine usually starts as early as 6:30 in the morning.',
          'Currently I work as ... and attend a course on the side.',
          'I prefer buying fresh groceries at the weekly farmers market.',
          'Next year I would like to pass my B1 exam.',
          'That is important to me because I want to grow professionally.',
        ],
        images: [
          {
            id: 'a2_set3_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Heimatland?',
              'Alltag?',
              'Hobbys?',
              'Arbeit / Studium?',
              '... kaufe gern ...',
              'Zukunft?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Heimatland?:
Ich komme aus Marokko, genauer gesagt aus Casablanca. Die Stadt liegt am Meer und hat das ganze Jahr über viele Sonnenstunden. Meine Familie lebt noch dort und wir telefonieren jede Woche.

• Alltag?:
Mein Alltag ist ziemlich voll, aber gut organisiert. Morgens fahre ich mit der U-Bahn zur Arbeit und am Nachmittag lerne ich eine Stunde Deutsch. Abends koche ich gerne etwas Warmes.

• Arbeit / Studium?:
Ich arbeite als Krankenpflegerin in einer Klinik. Der Beruf ist manchmal anstrengend, aber ich helfe sehr gerne anderen Menschen. Alle im Team sind sehr freundlich.

• ... kaufe gern ...:
Ich kaufe gern frisches Obst und Gewürze auf dem Markt ein. Außerdem kaufe ich manchmal Bücher auf Deutsch, weil ich mein Lesen verbessern möchte.

• Zukunft?:
In der Zukunft möchte ich das Zertifikat B1 machen. Danach will ich eine Weiterbildung im Krankenhaus beginnen und noch mehr Erfahrung sammeln.

• Mögliche Frage 1 — Was vermissen Sie aus Ihrem Heimatland?:
Am meisten vermisse ich das Essen meiner Mutter und die gemeinsamen Abende mit meinen Verwandten.

• Mögliche Frage 2 — Wie lange dauert Ihr Weg zur Arbeit?:
Mit der U-Bahn brauche ich ungefähr zwanzig Minuten bis zur Klinik.

• Mögliche Frage 3 — Was für Bücher lesen Sie am liebsten?:
Ich lese am liebsten kurze Geschichten und einfache Romane für Deutschlernende.`,
        sampleDialogueOrSpeechEn: `• Home Country?:
I come from Morocco, more precisely from Casablanca. The city is by the sea and has many hours of sunshine all year round. My family still lives there and we call each other every week.

• Daily Routine?:
My daily routine is quite busy, but well organized. In the morning I take the subway to work and in the afternoon I study German for an hour. In the evening I like to cook something warm.

• Work / Studies?:
I work as a nurse in a clinic. The profession is sometimes exhausting, but I really enjoy helping other people. Everyone in the team is very friendly.

• ... like buying ...:
I like buying fresh fruit and spices at the market. In addition, I sometimes buy books in German because I want to improve my reading.

• Future?:
In the future I would like to take the B1 certificate. After that I want to start further training at the hospital and gain even more experience.

• Follow-Up Question 1 — What do you miss from your home country?:
Most of all I miss my mother's cooking and the evenings together with my relatives.

• Follow-Up Question 2 — How long is your commute to work?:
By subway it takes me about twenty minutes to reach the clinic.

• Follow-Up Question 3 — What kind of books do you like reading most?:
I most like reading short stories and easy novels for German learners.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten am Ende Ihres Kurses eine kleine Abschiedsparty organisieren. Besprechen Sie gemeinsam die Punkte in der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner would like to organize a small farewell party at the end of your course. Discuss the points in the table together.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann? (Freitagabend / Samstagmittag / Sonntag)',
          'Wo? (im Kursraum / im Café / bei mir zu Hause)',
          'Essen & Trinken? (Pizza bestellen / Kuchen backen / Getränke)',
          'Programm / Musik? (Musik hören / Fotos zeigen / noch etwas?)',
        ],
        usefulPhrases: [
          'Wollen wir am Freitagabend nach der Prüfung feiern?',
          'Im Café ist es bequem, aber im Kursraum zahlen wir keine Miete.',
          'Was hältst du davon, wenn jeder etwas Kleines mitbringt?',
          'Ich schlage vor, dass wir eine Playlist mit Liedern aus allen Ländern machen.',
          'Können wir auch ein kleines Geschenk für unsere Lehrerin kaufen?',
          'Einverstanden! Ich kümmere mich um die Getränke und du um die Musik.',
        ],
        usefulPhrasesEn: [
          'Shall we celebrate on Friday evening after the exam?',
          'It is comfortable in a café, but in the classroom we pay no rent.',
          'What do you think if everyone brings something small?',
          'I suggest that we make a playlist with songs from all countries.',
          'Can we also buy a small gift for our teacher?',
          'Agreed! I will take care of the drinks and you take care of the music.',
        ],
        images: [
          {
            id: 'a2_set3_aufgabe2_party',
            number: 1,
            label: 'Abschiedsparty im Deutschkurs — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Abschiedsparty im Deutschkurs', [
              { question: 'Wann?', options: ['Freitagabend', 'Samstagmittag', 'Sonntag'] },
              { question: 'Wo?', options: ['im Kursraum', 'im Café', 'zu Hause'] },
              { question: 'Essen & Trinken?', options: ['Pizza bestellen', 'Kuchen backen', 'Getränke'] },
              { question: 'Programm?', options: ['Musik hören', 'Fotos zeigen', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Bald ist unser Deutschkurs fertig. Sollen wir eine Abschiedsparty für unsere Gruppe organisieren?
B: Ja, super Idee! Wann passt es allen am besten? Vielleicht am Freitagabend direkt nach dem Unterricht?
A: Am Freitagabend arbeiten einige Leute noch. Was denkst du über Samstagmittag um 14 Uhr?
B: Samstag um 14 Uhr finde ich viel besser, weil dann niemand Stress hat.
A: Gut, dann nehmen wir Samstagmittag. Wo wollen wir feiern? Im Café oder im Kursraum?
B: Im Café wird es für zwanzig Personen ziemlich teuer. Ich schlage vor, dass wir den Kursraum reservieren.
A: Das stimmt, im Kursraum haben wir genug Platz und Tische. Und was machen wir mit Essen und Trinken?
B: Wir können zwei große Pizzen bestellen und ich kann einen Schokoladenkuchen backen.
A: Toll! Dann bringe ich Wasser, Apfelsaft und Tee für alle mit.
B: Perfekt. Brauchen wir auch ein Programm oder Musik?
A: Ja, auf jeden Fall! Ich kann meine Box mitbringen, dann können wir internationale Musik hören.
B: Gute Idee! Und wir können unsere Fotos vom Kursausflug auf dem Bildschirm zeigen.
A: Das wird bestimmt lustig! Wollen wir auch ein Geschenk für unsere Lehrerin kaufen?
B: Ja, unbedingt! Vielleicht einen Blumenstrauß und eine Karte von uns allen.
A: Wunderbar! Dann schreibe ich heute Abend in unsere Kursgruppe und sage allen Bescheid.`,
        sampleDialogueOrSpeechEn: `A: Hello! Soon our German course will be finished. Should we organize a farewell party for our group?
B: Yes, great idea! When does it suit everyone best? Maybe on Friday evening right after class?
A: On Friday evening some people are still working. What do you think about Saturday noon at 2 p.m.?
B: I think Saturday at 2 p.m. is much better because then nobody is stressed.
A: Good, then let's pick Saturday afternoon. Where do we want to celebrate? In a café or in the classroom?
B: In a café it gets quite expensive for twenty people. I suggest that we reserve the classroom.
A: That's true, in the classroom we have enough space and tables. And what shall we do about food and drinks?
B: We can order two large pizzas and I can bake a chocolate cake.
A: Great! Then I'll bring water, apple juice, and tea for everyone.
B: Perfect. Do we also need an activity program or music?
A: Yes, definitely! I can bring my speaker, then we can listen to international music.
B: Good idea! And we can show our photos from the course excursion on the screen.
A: That will surely be fun! Should we also buy a gift for our teacher?
B: Yes, absolutely! Maybe a bouquet of flowers and a card from all of us.
A: Wonderful! Then I will write in our course chat tonight and let everyone know.`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 4: Internationaler Kochabend
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-04',
    level: 'A2',
    title: 'A2 Satz 4: Sich vorstellen & Kochabend planen',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Kochen, Wohnen, Lesen, Urlaub, Familie & Internationaler Kochabend',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ich wohne zusammen mit meinem Bruder in einer Dreizimmerwohnung.',
          'Am Wochenende koche ich gerne typische Gerichte aus meiner Heimat.',
          'Wenn ich Zeit habe, lese ich Nachrichten und Artikel auf Deutsch.',
          'Im letzten Urlaub bin ich ans Meer gefahren und habe mich ausgeruht.',
          'Mein Lieblingsessen ist ..., weil es sehr aromatisch schmeckt.',
          'Für mich ist gemeinsames Essen mit der Familie besonders schön.',
        ],
        usefulPhrasesEn: [
          'I live together with my brother in a three-room apartment.',
          'On weekends I enjoy cooking traditional dishes from my homeland.',
          'When I have time, I read news and articles in German.',
          'On my last vacation I went to the sea and rested.',
          'My favorite food is ... because it tastes very aromatic.',
          'For me, eating together with family is especially nice.',
        ],
        images: [
          {
            id: 'a2_set4_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Familie?',
              'Kochen & Essen?',
              'Sprachen?',
              'Wohnen?',
              '... lese gern ...',
              'Urlaub?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Wohnen?:
Ich wohne seit vier Jahren in einer gemütlichen Wohnung im zweiten Stock. Sie hat zwei Schlafzimmer, ein Wohnzimmer und einen kleinen Balkon. Vom Balkon sehe ich direkt auf einen Park.

• Kochen & Essen?:
Ich koche sehr gerne, besonders für Gäste. Am liebsten bereite ich Linsensuppe, gegrilltes Gemüse und frisches Brot zu. Fast Food esse ich nur selten.

• Familie?:
Meine Eltern und meine zwei Brüder wohnen in der Nähe. Jeden Sonntag essen wir zusammen zu Mittag und erzählen uns, was in der Woche passiert ist.

• ... lese gern ...:
Ich lese gern Rezepte, Kochbücher und kurze Zeitungsartikel. Abends vor dem Schlafen lese ich immer fünfzehn Minuten auf Deutsch.

• Urlaub?:
Letzten Sommer habe ich zwei Wochen Urlaub in Italien gemacht. Das Essen dort war fantastisch und ich habe viele alte Städte besichtigt.

• Mögliche Frage 1 — Welches Zimmer gefällt Ihnen in Ihrer Wohnung am besten?:
Am besten gefällt mir die Küche, weil sie sehr hell ist und wir dort oft zusammen sitzen.

• Mögliche Frage 2 — Können Sie ein typisches Gericht aus Ihrem Land nennen?:
Ja, zum Beispiel Couscous mit viel Gemüse. Das kocht man bei uns oft für Feste.

• Mögliche Frage 3 — Wohin möchten Sie im nächsten Urlaub reisen?:
Nächstes Jahr möchte ich gerne nach Wien fahren und dort Museen besuchen.`,
        sampleDialogueOrSpeechEn: `• Housing?:
I have been living for four years in a cozy apartment on the second floor. It has two bedrooms, a living room, and a small balcony. From the balcony I look directly onto a park.

• Cooking & Food?:
I really like cooking, especially for guests. Most of all I prepare lentil soup, grilled vegetables, and fresh bread. I rarely eat fast food.

• Family?:
My parents and my two brothers live nearby. Every Sunday we eat lunch together and tell each other what happened during the week.

• ... like reading ...:
I like reading recipes, cookbooks, and short newspaper articles. In the evening before sleeping, I always read for fifteen minutes in German.

• Vacation?:
Last summer I took two weeks of vacation in Italy. The food there was fantastic and I visited many old cities.

• Follow-Up Question 1 — Which room do you like best in your apartment?:
I like the kitchen best because it is very bright and we often sit together there.

• Follow-Up Question 2 — Can you name a typical dish from your country?:
Yes, for example couscous with lots of vegetables. In our country people often cook that for celebrations.

• Follow-Up Question 3 — Where would you like to travel on your next vacation?:
Next year I would like to go to Vienna and visit museums there.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten mit Freundinnen und Freunden einen internationalen Kochabend machen. Besprechen Sie alle Punkte in der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner want to host an international cooking evening with friends. Discuss all points in the table.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann? (Samstagabend / Sonntagmittag / Freitag)',
          'Wo kochen? (bei mir / bei dir / in der Schulküche)',
          'Welche Gerichte? (Suppe / Salat / Hauptgericht & Dessert)',
          'Was noch besorgen? (Zutaten / Getränke / ?)',
        ],
        usefulPhrases: [
          'Hättest du Lust, nächsten Samstag zusammen zu kochen?',
          'Meine Küche ist groß genug für fünf Personen.',
          'Wir könnten ein Menü mit Vorspeise, Hauptgericht und Dessert machen.',
          'Isst jemand aus der Gruppe vegetarisch?',
          'Wir treffen uns eine Stunde vorher und gehen gemeinsam einkaufen.',
          'Das klingt nach einem tollen Abend!',
        ],
        usefulPhrasesEn: [
          'Would you like to cook together next Saturday?',
          'My kitchen is big enough for five people.',
          'We could make a menu with starter, main dish, and dessert.',
          'Does anyone in the group eat vegetarian?',
          'We can meet one hour earlier and go grocery shopping together.',
          'That sounds like a wonderful evening!',
        ],
        images: [
          {
            id: 'a2_set4_aufgabe2_kochabend',
            number: 1,
            label: 'Internationaler Kochabend — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Internationaler Kochabend', [
              { question: 'Wann?', options: ['Freitagabend', 'Samstagabend', 'Sonntagmittag'] },
              { question: 'Wo kochen?', options: ['bei mir zu Hause', 'bei dir', 'Schulküche'] },
              { question: 'Welche Gerichte?', options: ['Suppe & Salat', 'Hauptgericht', 'Dessert'] },
              { question: 'Was besorgen?', options: ['frisches Gemüse', 'Getränke', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Wir haben doch gesagt, dass wir einen internationalen Kochabend machen wollen. Wann hast du Zeit?
B: Nächsten Samstagabend passt es mir sehr gut. Da muss am nächsten Tag niemand früh aufstehen.
A: Stimmt! Dann nehmen wir Samstag um 18 Uhr. Wo sollen wir kochen? Bei dir oder bei mir?
B: Bei mir ist die Küche sehr klein. Wenn es für dich okay ist, können wir gern bei dir kochen.
A: Klar, meine Küche hat einen großen Esstisch und zwei Backöfen. Welche Gerichte wollen wir kochen?
B: Ich schlage vor, dass wir zuerst eine warme Gemüsesuppe machen. Und du?
A: Super! Als Hauptgericht kann ich Reis mit Hähnchen und einer milden Soße kochen. Aber wir brauchen auch etwas Vegetarisches für Lena.
B: Gute Idee, dann machen wir zusätzlich einen bunten Salat mit Olivenöl und Zitrone.
A: Und zum Nachtisch können wir Obstsalat mit Vanilleeis servieren.
B: Lecker! Wer kauft die Zutaten ein?
A: Wir können am Samstagvormittag zusammen auf den Markt gehen. Dort bekommen wir frisches Gemüse und Gewürze.
B: Ja, das mache ich gern. Soll ich auch Getränke mitbringen?
A: Bitte ja, Mineralwasser, Apfelsaft und Tee wären super. Ich habe noch Servietten und Teller zu Hause.
B: Dann fehlt uns nichts mehr. Ich freue mich schon sehr auf Samstagabend!
A: Ich mich auch. Bis Samstag um 10 Uhr vor dem Markt!`,
        sampleDialogueOrSpeechEn: `A: Hello! We did say that we wanted to do an international cooking evening. When do you have time?
B: Next Saturday evening suits me very well. Nobody has to get up early the next day.
A: True! Then let's choose Saturday at 6 p.m. Where should we cook? At your place or mine?
B: At my place the kitchen is very small. If it is okay with you, we can gladly cook at your place.
A: Sure, my kitchen has a large dining table and two ovens. Which dishes do we want to cook?
B: I suggest that we first make a warm vegetable soup. And you?
A: Great! As a main dish I can cook rice with chicken and a mild sauce. But we also need something vegetarian for Lena.
B: Good idea, then we'll additionally make a colorful salad with olive oil and lemon.
A: And for dessert we can serve fruit salad with vanilla ice cream.
B: Delicious! Who will buy the ingredients?
A: We can go to the market together on Saturday morning. There we can get fresh vegetables and spices.
B: Yes, I'd love to do that. Should I bring drinks as well?
A: Please yes, sparkling water, apple juice, and tea would be great. I still have napkins and plates at home.
B: Then we aren't missing anything anymore. I am really looking forward to Saturday evening!
A: Me too. See you Saturday at 10 a.m. in front of the market!`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 5: Wochenendausflug in die Berge
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-05',
    level: 'A2',
    title: 'A2 Satz 5: Sich vorstellen & Ausflug in die Berge',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Natur, Sport, Verkehrsmittel, Wetter, Freunde & Wochenendausflug in die Berge',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ich arbeite im Büro, deshalb sitze ich unter der Woche viel.',
          'Am Wochenende bin ich am liebsten draußen in der Natur.',
          'Normalerweise fahre ich mit dem Zug, weil das sehr bequem ist.',
          'Wenn das Wetter schön ist, gehe ich mit Freunden wandern.',
          'Regen gefällt mir nicht so gut, aber im Winter mag ich Schnee.',
          'Diese Aktivität macht mir Spaß, weil ich dabei den Kopf frei bekomme.',
        ],
        usefulPhrasesEn: [
          'I work in an office, so I sit a lot during the week.',
          'On weekends I prefer being outdoors in nature.',
          'Normally I travel by train because it is very comfortable.',
          'When the weather is nice, I go hiking with friends.',
          'I do not like rain as much, but in winter I like snow.',
          'I enjoy this activity because it helps me clear my mind.',
        ],
        images: [
          {
            id: 'a2_set5_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Beruf?',
              'Sport & Natur?',
              'Freunde?',
              'Verkehrsmittel?',
              '... fahre gern ...',
              'Wetter?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Beruf?:
Ich bin Informatiker und arbeite in einer kleinen Firma. Meine Arbeit ist interessant, aber ich sitze acht Stunden am Tag vor dem Computer. Deshalb brauche ich am Abend Bewegung.

• Sport & Natur?:
Nach der Arbeit gehe ich dreimal pro Woche joggen oder spiele Badminton. Am Sonntag wandere ich gerne im Wald oder auf einem Berg, weil die frische Luft mir gut tut.

• Verkehrsmittel?:
Ich habe kein eigenes Auto. In der Stadt benutze ich jeden Tag die Straßenbahn oder mein Fahrrad. Für längere Strecken nehme ich fast immer den Zug.

• ... fahre gern ...:
Ich fahre gern mit dem Fahrrad am See entlang. Im Urlaub fahre ich auch gern mit dem Zug in andere Regionen, weil man dabei schön aus dem Fenster schauen kann.

• Wetter?:
Mein Lieblingswetter ist sonnig und mild, ungefähr zwanzig Grad. Bei starkem Regen bleibe ich lieber zu Hause und koche eine heiße Suppe.

• Mögliche Frage 1 — Wie fahren Sie bei schlechtem Wetter zur Arbeit?:
Wenn es regnet oder schneit, nehme ich die Straßenbahn. Die Haltestelle ist direkt vor meinem Haus.

• Mögliche Frage 2 — Wandern Sie lieber allein oder mit Freunden?:
Ich wandere meistens mit zwei Freunden zusammen, weil man sich unterwegs nett unterhalten kann.

• Mögliche Frage 3 — Welche Jahreszeit mögen Sie am liebsten?:
Am liebsten mag ich den Frühling, wenn alles grün wird und es nicht zu heiß ist.`,
        sampleDialogueOrSpeechEn: `• Profession?:
I am a computer scientist and work in a small company. My work is interesting, but I sit in front of the computer for eight hours a day. Therefore I need exercise in the evening.

• Sports & Nature?:
After work I go jogging three times a week or play badminton. On Sunday I like hiking in the forest or on a mountain because the fresh air is good for me.

• Means of Transport?:
I do not own a car. In the city I use the tram or my bicycle every day. For longer distances I almost always take the train.

• ... like riding / traveling ...:
I like riding my bicycle along the lake. On vacation I also like traveling by train to other regions because you can look nicely out the window.

• Weather?:
My favorite weather is sunny and mild, around twenty degrees. In heavy rain I prefer staying at home and cooking a hot soup.

• Follow-Up Question 1 — How do you go to work in bad weather?:
When it rains or snows, I take the tram. The stop is right in front of my house.

• Follow-Up Question 2 — Do you prefer hiking alone or with friends?:
I usually hike together with two friends because you can chat nicely along the way.

• Follow-Up Question 3 — Which season do you like most?:
I like spring the most, when everything turns green and it is not too hot.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner planen am nächsten Wochenende einen Ausflug in die Berge. Besprechen Sie alle Punkte in der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner are planning a weekend trip to the mountains next weekend. Discuss all points in the table.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wohin? (zum Bergsee / auf eine Alm / ins Bergdorf)',
          'Wann abfahren? (Samstag früh / Samstagmittag / Sonntag)',
          'Wie reisen? (mit dem Zug / mit dem Bus / mit dem Auto)',
          'Was einpacken? (Wanderschuhe / Proviant & Wasser / ?)',
        ],
        usefulPhrases: [
          'Wollen wir am Samstag früh um 8 Uhr losfahren?',
          'Mit dem Zug kommen wir direkt bis ins Bergdorf.',
          'Ich schlage vor, dass wir zuerst zum Bergsee wandern.',
          'Vergiss nicht deine Regenjacke, weil sich das Wetter schnell ändert.',
          'Wir sollten genug Wasser und belegte Brote mitnehmen.',
          'Abgemacht! Ich reserviere die Zugtickets.',
        ],
        usefulPhrasesEn: [
          'Shall we leave early on Saturday at 8 a.m.?',
          'By train we arrive directly in the mountain village.',
          'I suggest that we first hike to the mountain lake.',
          'Do not forget your rain jacket because the weather changes quickly.',
          'We should take enough water and sandwiches with us.',
          'Agreed! I will book the train tickets.',
        ],
        images: [
          {
            id: 'a2_set5_aufgabe2_berge',
            number: 1,
            label: 'Ausflug in die Berge — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Wochenendausflug in die Berge', [
              { question: 'Wohin?', options: ['zum Bergsee', 'auf eine Alm', 'ins Bergdorf'] },
              { question: 'Wann abfahren?', options: ['Samstag 8 Uhr', 'Samstagmittag', 'Sonntag früh'] },
              { question: 'Wie reisen?', options: ['mit dem Zug', 'mit dem Bus', 'mit dem Auto'] },
              { question: 'Was einpacken?', options: ['Wanderschuhe', 'Essen & Wasser', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hast du nächste Woche Lust auf einen Ausflug in die Berge? Das Wetter soll sonnig sein.
B: Oh ja, sehr gerne! Wohin genau wollen wir fahren? Vielleicht zum blauen Bergsee?
A: Der Bergsee ist wunderschön! Und danach können wir noch auf eine Alm gehen und dort etwas Warmes essen.
B: Klingt super! Wann fahren wir los? Ich denke, Samstag um 8 Uhr morgens wäre ideal.
A: Einverstanden, dann haben wir den ganzen Tag Zeit und es ist noch nicht so voll.
B: Wie wollen wir reisen? Mit dem Auto gibt es oft Stau. Sollen wir den Zug nehmen?
A: Ja, mit dem Zug fahren wir entspannt in einer Stunde direkt bis ins Tal. Ich schaue nach den Fahrkarten.
B: Danke! Und was müssen wir unbedingt einpacken?
A: Auf jeden Fall gute Wanderschuhe, Sonnenbrillen und mindestens zwei Liter Wasser pro Person.
B: Genau! Ich mache für uns beide Käsebrote und nehme Äpfel für den Weg mit.
A: Das ist sehr nett von dir. Sollen wir auch eine leichte Regenjacke einpacken?
B: Ja, in den Bergen wird es am Nachmittag oft windig. Eine Jacke ist immer vernünftig.
A: Perfekt! Dann treffen wir uns am Samstag um 7:45 Uhr vor dem Bahnhof.
B: Alles klar, ich freue mich auf unsere Wanderung!`,
        sampleDialogueOrSpeechEn: `A: Do you feel like going on a trip to the mountains next week? The weather is supposed to be sunny.
B: Oh yes, gladly! Where exactly do we want to go? Maybe to the blue mountain lake?
A: The mountain lake is gorgeous! And afterward we can go up to an alpine pasture and eat something warm there.
B: Sounds awesome! When do we set off? I think Saturday at 8 a.m. would be ideal.
A: Agreed, then we have the whole day and it is not so crowded yet.
B: How do we want to travel? By car there are often traffic jams. Should we take the train?
A: Yes, by train we travel relaxed in one hour straight to the valley. I will check the tickets.
B: Thanks! And what do we definitely need to pack?
A: Definitely good hiking boots, sunglasses, and at least two liters of water per person.
B: Exactly! I will make cheese sandwiches for both of us and bring apples for the trail.
A: That is very kind of you. Should we also pack a light rain jacket?
B: Yes, in the mountains it often gets windy in the afternoon. A jacket is always sensible.
A: Perfect! Then we'll meet on Saturday at 7:45 a.m. in front of the train station.
B: Alright, I am looking forward to our hike!`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 6: Sporttag im Park organisieren
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-06',
    level: 'A2',
    title: 'A2 Satz 6: Sich vorstellen & Sporttag im Park',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Gesundheit, Tagesablauf, Musik, Lernen, Freunde & Sporttag im Park',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Um gesund zu bleiben, trinke ich viel Wasser und schlafe acht Stunden.',
          'Mein Tagesablauf ist von Montag bis Freitag fast immer gleich.',
          'Beim Putzen oder Kochen höre ich immer fröhliche Musik.',
          'Am Wochenende treffe ich gern meine Freundinnen im Café.',
          'Deutsch lerne ich am besten mit Lernkarten und kurzen Videos.',
          'Bewegung an der frischen Luft macht mich sofort wacher.',
        ],
        usefulPhrasesEn: [
          'To stay healthy, I drink plenty of water and sleep eight hours.',
          'My daily schedule is almost always the same from Monday to Friday.',
          'While cleaning or cooking I always listen to cheerful music.',
          'On weekends I like meeting my friends at a café.',
          'I learn German best with flashcards and short videos.',
          'Exercise in the fresh air immediately makes me more awake.',
        ],
        images: [
          {
            id: 'a2_set6_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Gesundheit?',
              'Tagesablauf?',
              'Musik?',
              'Wochenende?',
              '... treffe gern ...',
              'Lernen?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Gesundheit?:
Gesundheit ist für mich sehr wichtig. Ich gehe jeden Tag mindestens dreißig Minuten zu Fuß und esse viel frisches Gemüse. Außerdem rauche ich nicht.

• Tagesablauf?:
Ich stehe um 7 Uhr auf und frühstücke in Ruhe. Von 8:30 bis 12:30 Uhr besuche ich meinen Deutschkurs. Am Nachmittag erledige ich Einkäufe und mache meine Hausaufgaben.

• Musik?:
Ich höre fast jeden Tag Musik, besonders Pop und ruhige Gitarrenmusik. Wenn ich traurig oder müde bin, gibt mir gute Musik neue Energie.

• ... treffe gern ...:
Ich treffe gern meine Nachbarn und Kurskollegen im Park. Manchmal spielen wir Tischtennis oder trinken zusammen einen Kaffee in der Sonne.

• Lernen?:
Beim Deutschlernen schreibe ich neue Wörter immer in ein kleines Heft mit Beispielsätzen. So kann ich die Grammatik schneller verstehen und mir Wörter besser merken.

• Mögliche Frage 1 — Was machen Sie am liebsten zur Entspannung?:
Zur Entspannung trinke ich am Abend einen Kräutertee und höre leise Musik.

• Mögliche Frage 2 — Wie viele Stunden schlafen Sie pro Nacht?:
Normalerweise schlafe ich sieben bis acht Stunden, dann bin ich am Morgen fit.

• Mögliche Frage 3 — Lernen Sie lieber in einer Gruppe oder allein?:
Vokabeln lerne ich lieber allein, aber Sprechen übe ich am liebsten in der Gruppe.`,
        sampleDialogueOrSpeechEn: `• Health?:
Health is very important to me. Every day I walk for at least thirty minutes and eat plenty of fresh vegetables. In addition, I do not smoke.

• Daily Schedule?:
I get up at 7 o'clock and have breakfast calmly. From 8:30 to 12:30 p.m. I attend my German course. In the afternoon I run errands and do my homework.

• Music?:
I listen to music almost every day, especially pop and calm guitar music. When I am sad or tired, good music gives me new energy.

• ... like meeting ...:
I like meeting my neighbors and course colleagues in the park. Sometimes we play table tennis or drink coffee together in the sun.

• Learning?:
When learning German, I always write new words in a small notebook with example sentences. That way I can understand the grammar faster and remember words better.

• Follow-Up Question 1 — What do you like to do most to relax?:
To relax, I drink herbal tea in the evening and listen to quiet music.

• Follow-Up Question 2 — How many hours do you sleep per night?:
Normally I sleep seven to eight hours, then I am energized in the morning.

• Follow-Up Question 3 — Do you prefer studying in a group or alone?:
I prefer studying vocabulary alone, but I like practicing speaking in a group best.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten mit Ihrer Lerngruppe einen Sporttag im Park organisieren. Besprechen Sie gemeinsam alle Fragen in der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner would like to organize a sports day in the park with your study group. Discuss all questions in the table together.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann? (Sonntagvormittag / Samstagnachmittag / Feiertag)',
          'Welche Sportarten? (Fußball / Volleyball / Joggen & Spiele)',
          'Wer macht mit? (nur der Kurs / auch Freunde / Familien)',
          'Essen & Trinken? (Obst & Wasser / Picknick / ?)',
        ],
        usefulPhrases: [
          'Wollen wir am Sonntagnachmittag im Stadtpark Sport machen?',
          'Fußball und Volleyball können alle zusammen in Teams spielen.',
          'Es wäre schön, wenn auch Freunde und Kinder mitmachen dürfen.',
          'Beim Sport braucht jeder viel Wasser und leichtes Essen.',
          'Ich kann einen Volleyball und eine Decke mitbringen.',
          'Super, dann lade ich alle Teilnehmer heute per Nachricht ein!',
        ],
        usefulPhrasesEn: [
          'Shall we do sports in the city park on Sunday afternoon?',
          'Everyone can play soccer and volleyball together in teams.',
          'It would be nice if friends and children were allowed to join as well.',
          'During sports everyone needs plenty of water and light food.',
          'I can bring a volleyball and a picnic blanket.',
          'Great, then I will invite all participants by message today!',
        ],
        images: [
          {
            id: 'a2_set6_aufgabe2_sporttag',
            number: 1,
            label: 'Sporttag im Park — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Sporttag im Park organisieren', [
              { question: 'Wann?', options: ['Samstagnachmittag', 'Sonntagvormittag', 'Feiertag'] },
              { question: 'Welche Sportarten?', options: ['Fußball', 'Volleyball', 'Spiele & Laufen'] },
              { question: 'Wer macht mit?', options: ['nur der Kurs', 'auch Freunde', 'mit Familien'] },
              { question: 'Essen & Trinken?', options: ['Wasser & Saft', 'Obst & Snacks', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Wir wollen doch bald einen Sporttag im Park organisieren. Welcher Tag wäre dafür gut?
B: Ich finde, Sonntagvormittag um 10 Uhr ist super. Da ist die Luft noch frisch und es ist noch nicht zu warm.
A: Gute Idee! Um 10 Uhr sind bestimmt alle wach. Welche Sportarten wollen wir anbieten?
B: Ich schlage vor, dass wir zuerst ein bisschen Fußball und danach Volleyball spielen. Da können viele gleichzeitig mitmachen.
A: Genau, und für die Leute, die nicht gern Ballspiele machen, können wir Federball mitnehmen.
B: Das gefällt mir! Sollen wir nur unseren Kurs einladen oder auch Freunde und Familien?
A: Wenn Familien und Freunde mitkommen, macht es noch mehr Spaß. Wir haben im Park ja genug Platz auf der großen Wiese.
B: Stimmt! Was machen wir mit Essen und Trinken? Nach dem Sport hat jeder Durst.
A: Jeder bringt seine eigene Wasserflasche mit, und wir kaufen gemeinsam Bananen, Äpfel und Müsliriegel.
B: Super, gesundes Essen passt perfekt zu einem Sporttag. Ich bringe außerdem eine große Picknickdecke mit.
A: Toll! Hast du auch einen Fußball und ein Volleyballnetz?
B: Den Fußball habe ich, aber ein Netz leider nicht. Wir können einfach im Kreis spielen.
A: Kein Problem! Dann schreibe ich jetzt alle wichtigen Infos in unsere Gruppe. Bis Sonntag um 10 Uhr im Park!`,
        sampleDialogueOrSpeechEn: `A: Hello! We do want to organize a sports day in the park soon. Which day would be good for that?
B: I think Sunday morning at 10 a.m. is great. The air is still fresh then and it is not too warm yet.
A: Good idea! By 10 a.m. everyone is surely awake. Which sports do we want to offer?
B: I suggest that we play soccer first and volleyball afterward. Lots of people can participate at the same time.
A: Exactly, and for the people who do not like ball games, we can bring badminton.
B: I like that! Should we invite only our course or also friends and families?
A: If families and friends come along, it is even more fun. After all, we have enough space on the big lawn in the park.
B: True! What shall we do about food and drinks? After sports everyone is thirsty.
A: Everyone brings their own water bottle, and together we'll buy bananas, apples, and granola bars.
B: Great, healthy food fits a sports day perfectly. I will also bring a large picnic blanket.
A: Awesome! Do you also have a soccer ball and a volleyball net?
B: I have the soccer ball, but unfortunately no net. We can simply play in a circle.
A: No problem! Then I will write all the important info in our group chat now. See you Sunday at 10 a.m. in the park!`,
        durationMinutes: 5,
      },
    ],
  },
];
