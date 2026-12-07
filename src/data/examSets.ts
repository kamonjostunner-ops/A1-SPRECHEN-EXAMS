import { ExamSet } from '../types/exam';

/**
 * 3 Official Goethe-Institut A1 (Start Deutsch 1) Sprechen Exam Sets
 */
export const EXAM_SETS: ExamSet[] = [
  {
    serialNumber: 'DE-A1-SP-01',
    title: 'Alltag, Einkaufen & Freizeit',
    subtitle: 'Goethe-Zertifikat A1 (Start Deutsch 1) — Modul Sprechen',
    examBoard: 'Goethe-Institut A1',
    theme: 'Sich vorstellen, Freizeitfragen & höfliche Bitten im Alltag',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich der Gruppe kurz vor (Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby). Buchstabieren Sie danach Ihren Nachnamen und nennen Sie Ihre Telefonnummer.',
        promptContent:
          'Stichwörter auf der Aufgabenkarte:\n• Name?\n• Alter?\n• Land?\n• Wohnort?\n• Sprachen?\n• Beruf?\n• Hobby?\n\nZusatzauftrag der Prüfungskommission:\n1. Bitte buchstabieren Sie Ihren Familiennamen.\n2. Wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Name und Alter nennen',
          'Herkunftsland und aktuellen Wohnort sagen',
          'Sprachen, Beruf und ein Hobby vorstellen',
          'Auf Rückfragen (Buchstabieren & Zahl) reagieren',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße ... und bin ... Jahre alt.',
          'Ich komme aus ... und wohne jetzt in ...',
          'Ich spreche Deutsch, Englisch und ...',
          'Mein Hobby ist ... / In meiner Freizeit spiele ich gern ...',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Guten Tag! Ich heiße Lukas Weber und bin 26 Jahre alt. Ich komme aus Österreich und wohne jetzt in München. Ich spreche Deutsch und ein bisschen Englisch. Von Beruf bin ich Mechaniker. In meiner Freizeit spiele ich gern Fußball und koche für meine Freunde.\nPrüfer: Danke, Herr Weber. Können Sie bitte Ihren Familiennamen buchstabieren?\nKandidat A: Ja, gern: W – E – B – E – R.\nPrüfer: Und wie ist Ihre Telefonnummer?\nKandidat A: Meine Nummer ist 0-1-7-6, 4-2-8-1-9-0-3.',
        sampleDialogueOrSpeechEn:
          'Candidate A: Good day! My name is Lukas Weber and I am 26 years old. I come from Austria and now live in Munich. I speak German and a little English. By profession I am a mechanic. In my free time I like to play football and cook for my friends.\nExaminer: Thank you, Mr. Weber. Could you please spell your surname?\nCandidate A: Yes, gladly: W – E – B – E – R.\nExaminer: And what is your phone number?\nCandidate A: My number is 0-1-7-6, 4-2-8-1-9-0-3.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Thema: „Einkaufen & Wochenende“. Ziehen Sie eine Wortkarte, stellen Sie Ihrem Partner eine passende Frage und beantworten Sie danach die Frage Ihres Partners.',
        promptContent:
          'Thema: Einkaufen & Wochenende\n\nWortkarten für Kandidat A & B:\n• Karte 1: Supermarkt / geöffnet?\n• Karte 2: Obst / kaufen?\n• Karte 3: Samstag / frühstücken?\n• Karte 4: Kino / Wochenende?',
        bulletPoints: [
          'Eine einfache W-Frage oder Ja/Nein-Frage stellen',
          'Direkt und klar auf die Frage des Partners antworten',
          'Wochentage, Uhrzeiten oder Preise korrekt verwenden',
          'Bei Unklarheit kurz nachfragen',
        ],
        usefulPhrases: [
          'Wann ist der Supermarkt geöffnet?',
          'Wo kaufst du gern Obst ein?',
          'Was machst du am Samstagvormittag?',
          'Gehen wir am Wochenende ins Kino?',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Sag mal, wann ist der Supermarkt am Samstag geöffnet?\nKandidat B: Der Supermarkt ist von 8 Uhr bis 20 Uhr geöffnet. Und wo kaufst du dein Obst?\nKandidat A: Ich kaufe frisches Obst meistens auf dem Markt. Was isst du am Samstag gern zum Frühstück?\nKandidat B: Ich trinke gern Kaffee und esse Brötchen mit Käse. Wollen wir am Sonntag ins Kino gehen?\nKandidat A: Ja, sehr gern! Um wie viel Uhr beginnt der Film?\nKandidat B: Um 18 Uhr.',
        sampleDialogueOrSpeechEn:
          'Candidate A: Tell me, when is the supermarket open on Saturday?\nCandidate B: The supermarket is open from 8 a.m. to 8 p.m. And where do you buy your fruit?\nCandidate A: I usually buy fresh fruit at the market. What do you like to eat for breakfast on Saturday?\nCandidate B: I like to drink coffee and eat bread rolls with cheese. Shall we go to the cinema on Sunday?\nCandidate A: Yes, I would love to! At what time does the film start?\nCandidate B: At 6 p.m.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte und formulieren Sie eine höfliche Bitte an Ihren Partner / Ihre Partnerin. Reagieren Sie anschließend freundlich auf die Bitte Ihres Partners.',
        promptContent:
          'Bildkarten-Situationen:\n• Bild A (Fenster im Kursraum): Es ist warm im Zimmer.\n• Bild B (Stift / Kugelschreiber): Sie möchten etwas notieren.\n• Bild C (Kaffee / Wasser): Sie haben Durst.\n• Bild D (Fotoapparat): Sie möchten ein Foto machen.',
        bulletPoints: [
          'Mit „Bitte“ oder „Könnten Sie / Kannst du bitte…?“ formulieren',
          'Freundlich zusagen („Ja, natürlich!“) oder höflich ablehnen',
          'Sich am Ende kurz bedanken',
        ],
        usefulPhrases: [
          'Kannst du bitte das Fenster aufmachen?',
          'Haben Sie bitte einen Stift für mich?',
          'Ja, natürlich! Hier, bitte schön.',
          'Vielen Dank, das ist sehr nett!',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Entschuldigung, es ist sehr warm hier. Kannst du bitte das Fenster aufmachen?\nKandidat B: Ja, klar, kein Problem! Ich öffne es sofort.\nKandidat A: Vielen Dank!\nKandidat B: Bitte schön. Sag mal, hast du vielleicht einen Kugelschreiber für mich? Ich habe meinen vergessen.\nKandidat A: Ja, natürlich! Hier ist ein blauer Stift für dich.\nKandidat B: Danke schön! Ich gebe ihn dir gleich zurück.',
        sampleDialogueOrSpeechEn:
          'Candidate A: Excuse me, it is very warm here. Can you please open the window?\nCandidate B: Yes, of course, no problem! I will open it right away.\nCandidate A: Thank you very much!\nCandidate B: You are welcome. Tell me, do you perhaps have a pen for me? I forgot mine.\nCandidate A: Yes, of course! Here is a blue pen for you.\nCandidate B: Thank you! I will give it right back to you.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-02',
    title: 'Reisen, Verkehr & Hotel',
    subtitle: 'Goethe-Zertifikat A1 (Start Deutsch 1) — Modul Sprechen',
    examBoard: 'Goethe-Institut A1',
    theme: 'Bahnhof, Zugverbindungen, Hotelzimmer & Reisebitten',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich der Gruppe kurz vor (Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby). Buchstabieren Sie eine Stadt und nennen Sie Ihre Hausnummer.',
        promptContent:
          'Stichwörter auf der Aufgabenkarte:\n• Name?\n• Alter?\n• Land?\n• Wohnort?\n• Sprachen?\n• Beruf?\n• Hobby?\n\nZusatzauftrag der Prüfungskommission:\n1. Bitte buchstabieren Sie Ihren Wohnort.\n2. Wie ist Ihre Hausnummer?',
        bulletPoints: [
          'Klare Vorstellung in vollständigen A1-Sätzen',
          'Herkunft und Sprachen deutlich aussprechen',
          'Städtenamen fehlerfrei buchstabieren',
          'Zahlen deutlich nennen',
        ],
        usefulPhrases: [
          'Hallo, mein Name ist ...',
          'Ich bin ... Jahre alt und wohne in ...',
          'Ich arbeite als ... bei ...',
          'Ich buchstabiere: ...',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Hallo! Mein Name ist Sofia Marino und ich bin 31 Jahre alt. Ich komme aus Italien, aber ich wohne seit einem Jahr in Berlin. Ich spreche Italienisch, Spanisch und Deutsch. Ich arbeite als Verkäuferin in einer Bäckerei. Mein Hobby ist Reisen.\nPrüfer: Vielen Dank, Frau Marino. Bitte buchstabieren Sie Ihren Wohnort.\nKandidat A: B – E – R – L – I – N.\nPrüfer: Und wie ist Ihre Hausnummer?\nKandidat A: Ich wohne in der Hauptstraße, Hausnummer 48.',
        sampleDialogueOrSpeechEn:
          'Candidate A: Hello! My name is Sofia Marino and I am 31 years old. I come from Italy, but I have been living in Berlin for one year. I speak Italian, Spanish, and German. I work as a sales assistant in a bakery. My hobby is traveling.\nExaminer: Thank you, Ms. Marino. Please spell your city of residence.\nCandidate A: B – E – R – L – I – N.\nExaminer: And what is your house number?\nCandidate A: I live on Hauptstraße, house number 48.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Thema: „Reisen & Verkehr“. Stellen Sie Fragen zu den Stichwörtern auf den Karten und beantworten Sie die Fragen Ihres Partners.',
        promptContent:
          'Thema: Reisen & Verkehr\n\nWortkarten für Kandidat A & B:\n• Karte 1: Zug / Abfahrt?\n• Karte 2: Fahrkarte / kosten?\n• Karte 3: Hotel / Frühstück?\n• Karte 4: Urlaub / wohin?',
        bulletPoints: [
          'Nach Abfahrtszeit und Fahrpreis fragen',
          'Einfache Auskünfte zu Zug und Hotel geben',
          'Mit „mit dem Zug / Bus / Auto“ antworten',
          'Höflich nachfragen',
        ],
        usefulPhrases: [
          'Wann fährt der Zug nach Hamburg ab?',
          'Wie viel kostet die Fahrkarte?',
          'Fährst du mit dem Bus oder mit dem Zug?',
          'Hat das Hotel auch ein Frühstück?',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Entschuldigung, wann fährt der Zug nach Hamburg ab?\nKandidat B: Der Zug fährt um 10 Uhr 15 von Gleis 4 ab. Wie viel kostet denn eine Fahrkarte?\nKandidat A: Die Fahrkarte kostet 29 Euro. Wohin fährst du im Sommer in den Urlaub?\nKandidat B: Ich fahre an die Nordsee. Ich übernachte dort in einem kleinen Hotel.\nKandidat A: Super! Hat das Hotel auch Frühstück?\nKandidat B: Ja, das Frühstück ist inklusive und beginnt um 7 Uhr.',
        sampleDialogueOrSpeechEn:
          'Candidate A: Excuse me, when does the train to Hamburg depart?\nCandidate B: The train departs at 10:15 a.m. from platform 4. How much does a ticket cost?\nCandidate A: The ticket costs 29 euros. Where are you going on vacation in the summer?\nCandidate B: I am going to the North Sea. I am staying in a small hotel there.\nCandidate A: Great! Does the hotel also have breakfast?\nCandidate B: Yes, breakfast is included and starts at 7 a.m.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Formulieren Sie mithilfe der Bildkarten passende Bitten für eine Zugreise oder ein Hotel und reagieren Sie auf die Bitten Ihres Partners.',
        promptContent:
          'Bildkarten-Situationen:\n• Bild A (Koffer): Der Koffer ist sehr schwer.\n• Bild B (Sitzplatz im Zug): Ist der Platz frei?\n• Bild C (Zimmerschlüssel): Sie möchten den Schlüssel an der Rezeption.\n• Bild D (Stadtplan): Sie suchen den Bahnhof.',
        bulletPoints: [
          'Eine konkrete Bitte am Bahnhof oder im Hotel stellen',
          'Hilfsbereit oder erklärend reagieren',
          'Kurze Höflichkeitsformeln benutzen',
        ],
        usefulPhrases: [
          'Können Sie mir bitte mit dem Koffer helfen?',
          'Entschuldigung, ist dieser Platz noch frei?',
          'Könnten Sie mir bitte den Weg zum Bahnhof zeigen?',
          'Gern geschehen! Gute Reise!',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Entschuldigung, der Koffer ist sehr schwer. Können Sie mir bitte kurz helfen?\nKandidat B: Ja, sehr gern! Ich trage ihn bis zum Gleis. Ist dieser Platz hier eigentlich noch frei?\nKandidat A: Ja, bitte, setzen Sie sich! Und könnten Sie mir vielleicht den Stadtplan geben?\nKandidat B: Natürlich! Hier ist der Stadtplan. Der Bahnhof ist direkt rechts um die Ecke.\nKandidat A: Vielen Dank für Ihre Hilfe!\nKandidat B: Gern geschehen! Ich wünsche Ihnen eine gute Reise.',
        sampleDialogueOrSpeechEn:
          'Candidate A: Excuse me, the suitcase is very heavy. Can you please help me briefly?\nCandidate B: Yes, very gladly! I will carry it to the platform. Is this seat still free by the way?\nCandidate A: Yes, please sit down! And could you perhaps give me the city map?\nCandidate B: Of course! Here is the city map. The train station is right around the corner to the right.\nCandidate A: Thank you very much for your help!\nCandidate B: You are welcome! Have a nice trip.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-03',
    title: 'Wohnen, Gesundheit & Familie',
    subtitle: 'Goethe-Zertifikat A1 (Start Deutsch 1) — Modul Sprechen',
    examBoard: 'Goethe-Institut A1',
    theme: 'Wohnung, Arzttermin, Familie & Alltagshilfe',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich der Gruppe kurz vor (Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby). Buchstabieren Sie danach Ihren Vornamen und nennen Sie Ihr Geburtsjahr.',
        promptContent:
          'Stichwörter auf der Aufgabenkarte:\n• Name?\n• Alter?\n• Land?\n• Wohnort?\n• Sprachen?\n• Beruf?\n• Hobby?\n\nZusatzauftrag der Prüfungskommission:\n1. Bitte buchstabieren Sie Ihren Vornamen.\n2. Wann sind Sie geboren? (Jahr)',
        bulletPoints: [
          'Alle sieben Stichpunkte fließend abdecken',
          'Über Familie oder Arbeit kurz Auskunft geben',
          'Vornamen deutlich buchstabieren',
          'Jahreszahl korrekt aussprechen',
        ],
        usefulPhrases: [
          'Ich heiße ... und bin verheiratet / ledig.',
          'Ich wohne mit meiner Familie in ...',
          'Ich spreche ... als Muttersprache.',
          'Ich bin im Jahr ... geboren.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Guten Tag! Ich heiße Daniel Hoffmann und bin 34 Jahre alt. Ich komme aus der Schweiz und wohne in Basel. Ich spreche Deutsch, Französisch und Englisch. Ich arbeite als Krankenpfleger in einem Krankenhaus. Meine Hobbys sind Schwimmen und Lesen.\nPrüfer: Danke schön, Herr Hoffmann. Können Sie bitte Ihren Vornamen buchstabieren?\nKandidat A: Gern: D – A – N – I – E – L.\nPrüfer: Und in welchem Jahr sind Sie geboren?\nKandidat A: Ich bin 1991 (neunzehnhunderteinundneunzig) geboren.',
        sampleDialogueOrSpeechEn:
          'Candidate A: Good day! My name is Daniel Hoffmann and I am 34 years old. I come from Switzerland and live in Basel. I speak German, French, and English. I work as a nurse in a hospital. My hobbies are swimming and reading.\nExaminer: Thank you, Mr. Hoffmann. Could you please spell your first name?\nCandidate A: Gladly: D – A – N – I – E – L.\nExaminer: And in which year were you born?\nCandidate A: I was born in 1991.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Thema: „Wohnen & Gesundheit“. Fragen Sie Ihren Partner zu Wohnung und Terminen und geben Sie klare Antworten.',
        promptContent:
          'Thema: Wohnen & Gesundheit\n\nWortkarten für Kandidat A & B:\n• Karte 1: Wohnung / Zimmer?\n• Karte 2: Miete / pro Monat?\n• Karte 3: Arzttermin / wann?\n• Karte 4: Sport / wie oft?',
        bulletPoints: [
          'Frage zu Wohnungsgröße und Miete formulieren',
          'Über einen Termin beim Arzt sprechen',
          'Häufigkeitsangaben (einmal, zweimal pro Woche) verwenden',
        ],
        usefulPhrases: [
          'Wie viele Zimmer hat deine Wohnung?',
          'Wie hoch ist die Miete pro Monat?',
          'Wann hast du einen Termin beim Arzt?',
          'Wie oft machst du Sport?',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Wie viele Zimmer hat deine Wohnung?\nKandidat B: Meine Wohnung hat drei Zimmer, eine Küche und ein Bad. Wie hoch ist denn deine Miete?\nKandidat A: Ich zahle 650 Euro warm pro Monat. Sag mal, wann hast du den Termin beim Zahnarzt?\nKandidat B: Ich habe am Mittwoch um 14 Uhr 30 einen Termin. Machst du eigentlich oft Sport?\nKandidat A: Ja, ich gehe zweimal pro Woche joggen.\nKandidat B: Das ist sehr gesund!',
        sampleDialogueOrSpeechEn:
          'Candidate A: How many rooms does your apartment have?\nCandidate B: My apartment has three rooms, a kitchen, and a bathroom. How high is your rent?\nCandidate A: I pay 650 euros per month including utilities. Tell me, when is your appointment at the dentist?\nCandidate B: I have an appointment on Wednesday at 2:30 p.m. Do you actually do sports often?\nCandidate A: Yes, I go jogging twice a week.\nCandidate B: That is very healthy!',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Nutzen Sie die Bildkarten zu Wohnung und Gesundheit, formulieren Sie eine höfliche Bitte und antworten Sie auf die Bitte Ihres Partners.',
        promptContent:
          'Bildkarten-Situationen:\n• Bild A (Briefkasten / Post): Sie fahren drei Tage weg.\n• Bild B (Telefon / Arztpraxis): Sie brauchen einen neuen Termin.\n• Bild C (Musik / Lautstärke): Der Nachbar hört laut Musik.\n• Bild D (Apotheke / Tee): Sie haben Halsschmerzen.',
        bulletPoints: [
          'Freundliche Alltagsbitten formulieren',
          'Auf Nachbarn oder Termine höflich reagieren',
          'Dank und Verabschiedung',
        ],
        usefulPhrases: [
          'Könntest du bitte meine Blumen gießen?',
          'Machen Sie bitte die Musik etwas leiser?',
          'Kein Problem, das mache ich gern!',
          'Gute Besserung!',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Ich fahre am Wochenende weg. Kannst du bitte meine Blumen gießen und die Post nehmen?\nKandidat B: Ja, klar, das mache ich sehr gern! Hast du einen Schlüssel für mich?\nKandidat A: Ja, hier ist der Ersatzschlüssel. Vielen Dank!\nKandidat B: Bitte schön. Ach, noch eine Bitte: Ich habe heute Kopfschmerzen. Kannst du die Musik etwas leiser machen?\nKandidat A: Oh, tut mir leid! Ich mache sie sofort leiser. Gute Besserung!\nKandidat B: Danke schön!',
        sampleDialogueOrSpeechEn:
          'Candidate A: I am going away this weekend. Can you please water my flowers and take the mail?\nCandidate B: Yes, of course, I will gladly do that! Do you have a key for me?\nCandidate A: Yes, here is the spare key. Thank you very much!\nCandidate B: You are welcome. Oh, one more request: I have a headache today. Can you turn the music down a bit?\nCandidate A: Oh, I am sorry! I will turn it down right away. Get well soon!\nCandidate B: Thank you!',
        durationMinutes: 6,
      },
    ],
  },
];

/**
 * 3 Official ÖSD Zertifikat A1 Sprechen Exam Sets
 */
export const OSD_EXAM_SETS: ExamSet[] = [
  {
    serialNumber: 'OSD-A1-SP-01',
    title: 'ÖSD A1 Satz 1: Kennenlernen, Bildimpuls & Kaffeehaus-Treffen',
    subtitle: 'ÖSD Zertifikat A1 — Modul Sprechen',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Kontaktaufnahme, Alltag im Bild beschreiben & ein Treffen vereinbaren',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1: Kontaktaufnahme & Sich vorstellen',
        instruction:
          'Begrüßen Sie Ihre Gesprächspartnerin / Ihren Gesprächspartner freundlich und stellen Sie sich anhand der Leitfragen vor (Name, Wohnort, Herkunft, Familie, Beruf, Hobbys).',
        promptContent:
          'ÖSD Zertifikat A1 — Aufgabe 1 (ca. 3–4 Minuten):\nSprechen Sie miteinander. Fragen Sie einander nach:\n• Name & Herkunft\n• Wohnort & Familie\n• Arbeit / Deutschkurs\n• Hobbys am Wochenende',
        bulletPoints: [
          'Freundliche Begrüßung (Sie oder Du nach Vereinbarung)',
          'Persönliche Angaben klar formulieren',
          'Mindestens zwei Gegenfragen an den Partner stellen',
        ],
        usefulPhrases: [
          'Grüß Gott / Hallo! Wie heißen Sie?',
          'Woher kommen Sie und wo wohnen Sie jetzt?',
          'Haben Sie Geschwister oder Kinder?',
          'Was machen Sie gern am Wochenende?',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Hallo! Ich heiße Tobias Gruber. Und wie heißt du?\nKandidat B: Hallo Tobias, ich bin Anna Kovács. Woher kommst du?\nKandidat A: Ich komme aus Graz in Österreich und wohne jetzt in Wien. Ich lerne hier Informatik. Und woher kommst du?\nKandidat B: Ich komme aus Budapest und wohne seit sechs Monaten in Salzburg. Ich arbeite im Büro und habe einen Bruder.\nKandidat A: Was machst du gern am Wochenende?\nKandidat B: Ich gehe gern wandern und treffe meine Freunde im Kaffeehaus.',
        sampleDialogueOrSpeechEn:
          'Candidate A: Hello! My name is Tobias Gruber. And what is your name?\nCandidate B: Hello Tobias, I am Anna Kovács. Where are you from?\nCandidate A: I come from Graz in Austria and now live in Vienna. I study computer science here. And where are you from?\nCandidate B: I come from Budapest and have been living in Salzburg for six months. I work in an office and have one brother.\nCandidate A: What do you like to do on the weekend?\nCandidate B: I like going hiking and meeting my friends at the café.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2: Über ein Thema / eine Bildkarte sprechen',
        instruction:
          'Wählen Sie eine Bildkarte zum Thema „Wohnen & Essen“ und beschreiben Sie kurz, was Sie sehen und wie es bei Ihnen zu Hause ist.',
        promptContent:
          'ÖSD Bildimpuls — Thema: „Frühstück & Küche“\nAuf dem Bild sehen Sie eine Familie am Küchentisch (Kaffee, Orangensaft, Brot, Obst).\n\nLeitfragen:\n• Was sehen Sie auf dem Bild?\n• Wann und was frühstücken Sie?\n• Wer kocht bei Ihnen zu Hause?',
        bulletPoints: [
          'Gegenstände und Personen auf dem Bild benennen',
          'Eigene Gewohnheiten (Uhrzeit, Lieblingsspeisen) schildern',
          'Mit einem einfachen Satz abschließen',
        ],
        usefulPhrases: [
          'Auf dem Bild sehe ich eine Familie in der Küche.',
          'Auf dem Tisch stehen Kaffee, Brot und Obst.',
          'Ich frühstücke jeden Morgen um 7 Uhr.',
          'Am liebsten esse ich ... und trinke ...',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Auf diesem Bild sehe ich eine Familie in der Küche. Es ist Morgen. Auf dem Tisch stehen frisches Brot, Käse, Obst und eine Kanne Kaffee. Alle lachen und sprechen zusammen. Bei mir zu Hause frühstücke ich unter der Woche um halb acht. Ich trinke meistens einen Tee mit Zitrone und esse ein Marmeladebrot. Am Sonntag kocht mein Mann das Frühstück für uns alle.',
        sampleDialogueOrSpeechEn:
          'Candidate A: In this picture I see a family in the kitchen. It is morning. On the table there are fresh bread, cheese, fruit, and a pot of coffee. Everyone is laughing and talking together. At home, I have breakfast at 7:30 during the week. I usually drink tea with lemon and eat bread with jam. On Sunday, my husband prepares breakfast for all of us.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Aufgabe 3: Gemeinsam etwas planen',
        instruction:
          'Planen Sie gemeinsam mit Ihrem Partner / Ihrer Partnerin einen Ausflug oder ein Treffen am Samstagnachmittag.',
        promptContent:
          'Aufgabenstellung (ÖSD A1 Aufgabe 3):\nSie möchten am Samstag zusammen etwas unternehmen.\nPlanen Sie gemeinsam:\n• Wann treffen wir uns?\n• Wohin gehen wir? (Kaffeehaus / Park / Museum)\n• Wie kommen wir dorthin? (U-Bahn / Bus / zu Fuß)\n• Was nehmen wir mit?',
        bulletPoints: [
          'Tag und genaue Uhrzeit vorschlagen',
          'Ort gemeinsam auswählen',
          'Verkehrsmittel und Treffpunkt festlegen',
        ],
        usefulPhrases: [
          'Hast du am Samstag um 15 Uhr Zeit?',
          'Wollen wir ins Kaffeehaus oder in den Park gehen?',
          'Wir können mit der Straßenbahn fahren.',
          'Super! Dann treffen wir uns vor dem Eingang.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Hallo Anna, hast du am Samstagnachmittag Zeit? Wollen wir zusammen etwas machen?\nKandidat B: Ja, sehr gern! Um wie viel Uhr passt es dir?\nKandidat A: Wie wäre es um 15 Uhr? Wir könnten zuerst in den Stadtpark gehen und danach einen Kaffee trinken.\nKandidat B: Gute Idee! Fahren wir mit der U-Bahn zum Stadtpark?\nKandidat A: Ja, mit der U4 ist das ganz schnell. Nehmen wir eine Kamera mit?\nKandidat B: Ja, ich bringe meine Kamera mit. Bis Samstag um 15 Uhr vor der Station!\nKandidat A: Alles klar, bis Samstag!',
        sampleDialogueOrSpeechEn:
          'Candidate A: Hello Anna, do you have time on Saturday afternoon? Shall we do something together?\nCandidate B: Yes, gladly! What time suits you?\nCandidate A: How about 3 p.m.? First we could go to the city park and drink a coffee afterwards.\nCandidate B: Good idea! Shall we take the subway to the city park?\nCandidate A: Yes, with the U4 it is very fast. Shall we bring a camera?\nCandidate B: Yes, I will bring my camera. See you Saturday at 3 p.m. in front of the station!\nCandidate A: All right, see you Saturday!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'OSD-A1-SP-02',
    title: 'ÖSD A1 Satz 2: Sprachschule, Freizeitkarte & Geburtstagsgeschenk',
    subtitle: 'ÖSD Zertifikat A1 — Modul Sprechen',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Deutschkurs vorstellen, Freizeitbild & gemeinsam ein Geschenk kaufen',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1: Kontaktaufnahme & Sich vorstellen',
        instruction:
          'Tauschen Sie sich mit Ihrem Partner über Namen, Heimatland, Deutschkurs und tägliche Wege aus.',
        promptContent:
          'ÖSD Zertifikat A1 — Aufgabe 1 (ca. 3–4 Minuten):\nSprechen Sie miteinander über:\n• Name & Alter\n• Wohnort & Wohnung\n• Ihren Deutschkurs (wann? wie oft?)\n• Ihren Beruf / Ihr Studium',
        bulletPoints: [
          'Über den Deutschkurs und Lernzeiten berichten',
          'Alter und Wohnsituation kurz nennen',
          'Partner aktiv mit Fragen einbinden',
        ],
        usefulPhrases: [
          'Ich besuche dreimal pro Woche einen Deutschkurs.',
          'Der Kurs beginnt um 9 Uhr und dauert bis 12 Uhr.',
          'Wo lernst du Deutsch?',
          'Wie fährst du zur Arbeit oder zum Kurs?',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Guten Tag! Ich heiße Elena Novak und bin 28 Jahre alt. Ich wohne in einer Zweizimmerwohnung in Linz. Wie heißt du und wo wohnst du?\nKandidat B: Ich heiße Marco Rossi und wohne auch in Linz. Ich bin 24 Jahre alt. Gehst du hier in einen Deutschkurs?\nKandidat A: Ja, mein Deutschkurs ist am Montag, Mittwoch und Freitag von 9 bis 12 Uhr. Ich fahre immer mit dem Bus dorthin.\nKandidat B: Das ist praktisch. Ich arbeite als Koch und habe abends Sprachkurs.',
        sampleDialogueOrSpeechEn:
          'Candidate A: Good day! My name is Elena Novak and I am 28 years old. I live in a two-room apartment in Linz. What is your name and where do you live?\nCandidate B: My name is Marco Rossi and I also live in Linz. I am 24 years old. Do you attend a German course here?\nCandidate A: Yes, my German course is on Monday, Wednesday, and Friday from 9 to 12. I always take the bus there.\nCandidate B: That is practical. I work as a cook and have language class in the evening.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2: Über ein Thema / eine Bildkarte sprechen',
        instruction:
          'Beschreiben Sie die Bildkarte „Sport & Freizeit im Park“ und sprechen Sie kurz über Ihre eigenen Hobbys.',
        promptContent:
          'ÖSD Bildimpuls — Thema: „Sport & Freizeit“\nAuf dem Bild fahren zwei Personen Rad, im Hintergrund spielen Kinder Fußball.\n\nLeitfragen:\n• Welche Sportarten sehen Sie?\n• Welchen Sport machen Sie gern?\n• Wann haben Sie Zeit für Sport?',
        bulletPoints: [
          'Aktivitäten im Bild mit Verben im Präsens nennen',
          'Eigene Lieblingsaktivitäten beschreiben',
          'Tageszeit oder Wochentag angeben',
        ],
        usefulPhrases: [
          'Auf dem Foto fahren zwei Leute Fahrrad.',
          'Im Sommer schwimme ich sehr gern.',
          'Ich habe am Dienstagabend Zeit für Sport.',
          'Sport macht mir viel Spaß und hält mich fit.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Auf dem Bild sehe ich einen großen, grünen Park. Zwei junge Leute fahren dort Fahrrad und die Sonne scheint. Hinten auf der Wiese spielen Kinder Fußball. Ich selbst fahre im Sommer auch sehr gern Rad und gehe zweimal pro Woche schwimmen. Am Dienstag und am Donnerstag habe ich nach der Arbeit Zeit dafür. Sport im Freien gefällt mir besonders gut.',
        sampleDialogueOrSpeechEn:
          'Candidate A: In the picture I see a big green park. Two young people are riding bicycles there and the sun is shining. In the back on the lawn, children are playing soccer. I also like riding a bicycle very much in the summer and go swimming twice a week. On Tuesday and Thursday I have time for it after work. I especially enjoy outdoor sports.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Aufgabe 3: Gemeinsam etwas planen',
        instruction:
          'Ihre Freundin / Ihr Freund aus dem Deutschkurs hat am Freitag Geburtstag. Planen Sie gemeinsam ein Geschenk und die Einkaufstour.',
        promptContent:
          'Aufgabenstellung (ÖSD A1 Aufgabe 3):\nIhre Kollegin Lisa feiert am Freitag Geburtstag.\nPlanen Sie gemeinsam:\n• Was kaufen wir? (Buch / Blumen / Schokolade)\n• Wie viel Geld geben wir aus?\n• Wann und wo gehen wir einkaufen?',
        bulletPoints: [
          'Geschenkideen vorschlagen und abstimmen',
          'Gemeinsames Budget (z. B. 20 Euro) klären',
          'Treffpunkt vor dem Geschäft ausmachen',
        ],
        usefulPhrases: [
          'Was sollen wir Lisa zum Geburtstag kaufen?',
          'Sie liest sehr gern — vielleicht ein Buch?',
          'Jeder zahlt zehn Euro, ist das gut?',
          'Treffen wir uns am Donnerstag um 17 Uhr in der Stadt!',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Marco, Lisa hat am Freitag Geburtstag. Was können wir ihr kaufen?\nKandidat B: Gute Frage! Vielleicht Blumen und Schokolade? Oder liest sie gern?\nKandidat A: Ja, sie liest sehr gern! Kaufen wir ein schönes Buch und eine kleine Karte dazu.\nKandidat B: Super Idee! Wie viel wollen wir zusammen bezahlen?\nKandidat A: Ungefähr 20 Euro, also 10 Euro pro Person. Passt das für dich?\nKandidat B: Ja, perfekt! Wann gehen wir in die Buchhandlung?\nKandidat A: Am Donnerstag nach dem Kurs um 16 Uhr 30. Wir treffen uns vor dem Rathaus.',
        sampleDialogueOrSpeechEn:
          'Candidate A: Marco, Lisa has her birthday on Friday. What can we buy her?\nCandidate B: Good question! Maybe flowers and chocolate? Or does she like reading?\nCandidate A: Yes, she loves reading! Let us buy a nice book and a small card with it.\nCandidate B: Great idea! How much do we want to spend together?\nCandidate A: About 20 euros, so 10 euros per person. Does that work for you?\nCandidate B: Yes, perfect! When do we go to the bookstore?\nCandidate A: On Thursday after class at 4:30 p.m. We will meet in front of the town hall.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'OSD-A1-SP-03',
    title: 'ÖSD A1 Satz 3: Einkauf im Supermarkt, Arztbesuch & Abendessen',
    subtitle: 'ÖSD Zertifikat A1 — Modul Sprechen',
    examBoard: 'ÖSD Zertifikat A1',
    theme: 'Vorstellung, Alltagssituation Einkaufen & gemeinsames Abendessen planen',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1: Kontaktaufnahme & Sich vorstellen',
        instruction:
          'Führen Sie ein kurzes Kennenlerngespräch auf A1-Niveau und sprechen Sie über Sprachen, Familie und Ihren Alltag.',
        promptContent:
          'ÖSD Zertifikat A1 — Aufgabe 1 (ca. 3–4 Minuten):\nFragen und antworten Sie zu:\n• Name & Geburtsland\n• Sprachen in der Familie\n• Einkaufen & Lieblingsessen\n• Pläne für den Abend',
        bulletPoints: [
          'Sätze mit einfachen Konnektoren („und“, „aber“) bilden',
          'Muttersprache und Fremdsprachen benennen',
          'Auf die Antworten des Gesprächspartners reagieren',
        ],
        usefulPhrases: [
          'Welche Sprachen sprichst du zu Hause?',
          'Ich spreche Arabisch, Französisch und ein wenig Deutsch.',
          'Mein Lieblingsessen ist ...',
          'Heute Abend möchte ich zu Hause kochen.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Hallo! Ich heiße Karim Haddad und komme aus Tunesien. Welche Sprachen sprichst du?\nKandidat B: Hallo Karim, ich bin Maria Bauer aus Innsbruck. Ich spreche Deutsch und Englisch. Und welche Sprachen sprichst du?\nKandidat A: Zu Hause spreche ich Arabisch und Französisch. Jetzt lerne ich Deutsch, weil ich hier als Elektriker arbeiten möchte.\nKandidat B: Das finde ich toll! Was ist dein Lieblingsessen?\nKandidat A: Ich esse sehr gern Fisch mit Reis und Gemüse.',
        sampleDialogueOrSpeechEn:
          'Candidate A: Hello! My name is Karim Haddad and I come from Tunisia. Which languages do you speak?\nCandidate B: Hello Karim, I am Maria Bauer from Innsbruck. I speak German and English. And which languages do you speak?\nCandidate A: At home I speak Arabic and French. Now I am learning German because I want to work here as an electrician.\nCandidate B: I think that is great! What is your favorite food?\nCandidate A: I really like eating fish with rice and vegetables.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2: Über ein Thema / eine Bildkarte sprechen',
        instruction:
          'Sprechen Sie über die Bildkarte „Auf dem Wochenmarkt“ und berichten Sie, wo und was Sie selbst einkaufen.',
        promptContent:
          'ÖSD Bildimpuls — Thema: „Auf dem Wochenmarkt“\nAuf dem Bild kauft eine Frau Äpfel, Tomaten und Blumen an einem Marktstand.\n\nLeitfragen:\n• Was kauft die Frau auf dem Bild?\n• Wo kaufen Sie Gemüse und Brot ein?\n• Was kostet ein Kilo Äpfel ungefähr?',
        bulletPoints: [
          'Lebensmittel und Preise auf Deutsch nennen',
          'Einkaufsgewohnheiten klar beschreiben',
          'Kurze Mengenangaben („ein Kilo“, „eine Packung“) nutzen',
        ],
        usefulPhrases: [
          'Auf dem Bild kauft eine Frau frische Äpfel und Tomaten.',
          'Der Verkäufer gibt ihr eine Tüte.',
          'Ich kaufe zweimal pro Woche im Supermarkt ein.',
          'Ein Kilo Äpfel kostet ungefähr drei Euro.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Auf der Bildkarte sehe ich einen bunten Wochenmarkt. Eine Frau steht vor einem Stand und kauft rote Äpfel, Tomaten und gelbe Blumen. Der Verkäufer lächelt und gibt ihr das Gemüse. Ich kaufe meine Lebensmittel meistens im Supermarkt neben meiner Wohnung, aber am Samstag gehe ich auch gern auf den Markt. Dort ist das Obst besonders frisch. Ein Kilo Äpfel kostet ungefähr drei Euro.',
        sampleDialogueOrSpeechEn:
          'Candidate A: On the picture card I see a colorful weekly market. A woman is standing in front of a stall and buying red apples, tomatoes, and yellow flowers. The seller is smiling and handing her the vegetables. I usually buy my groceries at the supermarket next to my apartment, but on Saturday I also like going to the market. The fruit is especially fresh there. One kilo of apples costs about three euros.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Aufgabe 3: Gemeinsam etwas planen',
        instruction:
          'Sie möchten am Sonntagabend zusammen kochen und essen. Planen Sie gemeinsam Menü, Einkauf und Uhrzeit.',
        promptContent:
          'Aufgabenstellung (ÖSD A1 Aufgabe 3):\nAm Sonntagabend kochen Sie zusammen bei Ihnen zu Hause.\nPlanen Sie gemeinsam:\n• Was kochen wir?\n• Wer kauft welche Zutaten?\n• Um wie viel Uhr beginnen wir?',
        bulletPoints: [
          'Einen Essensvorschlag machen',
          'Aufgaben (Einkaufen / Kochen / Getränke) aufteilen',
          'Zeitpunkt für das Treffen vereinbaren',
        ],
        usefulPhrases: [
          'Wollen wir am Sonntagabend Spaghetti mit Tomatensoße kochen?',
          'Ich bringe den Salat und die Getränke mit.',
          'Kannst du Nudeln und Käse kaufen?',
          'Komm bitte um 18 Uhr zu mir!',
        ],
        sampleDialogueOrSpeech:
          'Kandidat A: Maria, wir möchten am Sonntag zusammen kochen. Was wollen wir machen?\nKandidat B: Ich schlage Spaghetti mit frischer Tomatensoße und einen grünen Salat vor. Magst du das?\nKandidat A: Ja, sehr gern! Und zum Nachtisch vielleicht Eis oder Obst?\nKandidat B: Obst ist super! Ich kaufe die Tomaten, den Salat und Orangen.\nKandidat A: Gut, dann besorge ich die Spaghetti, den Käse und Mineralwasser. Um wie viel Uhr treffen wir uns?\nKandidat B: Komm doch um 18 Uhr zu mir in die Wohnung!\nKandidat A: Perfekt! Ich freue mich auf Sonntag um 18 Uhr.',
        sampleDialogueOrSpeechEn:
          'Candidate A: Maria, we want to cook together on Sunday. What should we make?\nCandidate B: I suggest spaghetti with fresh tomato sauce and a green salad. Do you like that?\nCandidate A: Yes, very much! And for dessert maybe ice cream or fruit?\nCandidate B: Fruit is great! I will buy the tomatoes, the salad, and oranges.\nCandidate A: Good, then I will get the spaghetti, the cheese, and mineral water. At what time shall we meet?\nCandidate B: Why don’t you come to my apartment at 6 p.m.!\nCandidate A: Perfect! I look forward to Sunday at 6 p.m.',
        durationMinutes: 6,
      },
    ],
  },
];

export const ALL_EXAM_SETS: ExamSet[] = [...EXAM_SETS, ...OSD_EXAM_SETS];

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
