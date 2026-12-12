import set2Bild1Cafe from '../assets/images/set2_bild1_cafe_1796743567124.jpg';
import set2Bild2Kueche from '../assets/images/set2_bild2_kueche_1796743567268.jpg';
import set2Bild3Bahnhof from '../assets/images/set2_bild3_bahnhof_1796743568006.jpg';
import set3Bild1Arztpraxis from '../assets/images/set3_bild1_arztpraxis_1796743568092.jpg';
import set3Bild2ParkSport from '../assets/images/set3_bild2_park_sport_1796743569777.jpg';
import set3Bild3Supermarkt from '../assets/images/set3_bild3_supermarkt_1796743568452.jpg';
import set4HotelRezeption from '../assets/images/set4_hotel_rezeption_1796750716514.jpg';
import set5ApothekeTheke from '../assets/images/set5_apotheke_theke_1796750717720.jpg';
import set6RestaurantTisch from '../assets/images/set6_restaurant_tisch_1796750717898.jpg';
import set7DeutschkursKlasse from '../assets/images/set7_deutschkurs_klasse_1796750719116.jpg';
import set8BueroArbeit from '../assets/images/set8_buero_arbeit_1796750718889.jpg';
import set9PostPaket from '../assets/images/set9_post_paket_1796750719145.jpg';
import genBaeckereiTheke from '../assets/images/gen_baeckerei_theke_1796751830530.jpg';
import genFahrkartenschalter from '../assets/images/gen_fahrkartenschalter_1796751829499.jpg';
import genBibliothek from '../assets/images/gen_bibliothek_1796751830936.jpg';
import genKinokasse from '../assets/images/gen_kinokasse_1796751831670.jpg';
import genBlumenladen from '../assets/images/gen_blumenladen_1796751831241.jpg';
import genTouristinfo from '../assets/images/gen_touristinfo_1796751834655.jpg';
import set16Fitnessstudio from '../assets/images/set16_fitnessstudio_1796829558195.jpg';
import set18Eisdiele from '../assets/images/set18_eisdiele_1796829559315.jpg';
import set19SprachschulePause from '../assets/images/set19_sprachschule_pause_1796829558598.jpg';
import set19BewerbungBuero from '../assets/images/set19_bewerbung_buero_1796829559295.jpg';
import set20FlughafenSchalter from '../assets/images/set20_flughafen_schalter_1796829559383.jpg';
import set20CampingSee from '../assets/images/set20_camping_see_1796829559881.jpg';
import set12Bushaltestelle from '../assets/images/set12_bushaltestelle_1796830537361.jpg';
import set13ZahnarztEmpfang from '../assets/images/set13_zahnarzt_empfang_1796830537128.jpg';
import set19Sprachtandem from '../assets/images/set19_sprachtandem_1796830537202.jpg';
import set19Schreibwaren from '../assets/images/set19_schreibwaren_1796830538887.jpg';
import set20RegenSchirme from '../assets/images/set20_regen_schirme_1796830538981.jpg';
import set20Reisebuero from '../assets/images/set20_reisebuero_1796830538868.jpg';

export interface ScenePhotoEntry {
  id: string;
  imageUrl: string;
  category: string;
  titleDe: string;
  titleEn: string;
  descriptionForPrompt: string;
}

/**
 * Curated 4:3 Photorealistic Scene Library bundled in the app
 * for matching or swapping photos inside generated ÖSD A1 Sprechen exams.
 */
export const SCENE_PHOTO_LIBRARY: ScenePhotoEntry[] = [
  {
    id: 'students_park',
    imageUrl: '/assets/osd/user_students_park.jpg',
    category: 'Schule & Alltag',
    titleDe: 'Zwei Schüler auf dem Weg',
    titleEn: 'Two Students Talking Outdoors',
    descriptionForPrompt:
      'Two young male students wearing jeans, T-shirts (brown and gray), backpacks, and holding yellow notebooks talking on a tree-lined park pathway near a house.',
  },
  {
    id: 'road_map_car',
    imageUrl: '/assets/osd/user_road_map_car.jpg',
    category: 'Reisen & Orientierung',
    titleDe: 'Mit Straßenkarte am Auto',
    titleEn: 'Reading a Road Map Beside Car',
    descriptionForPrompt:
      'A young man in a gray striped shirt and jeans holding a red-and-white road map beside a young woman in a black vest and purple sweater next to an open car door on a country road.',
  },
  {
    id: 'obstladen_einkauf',
    imageUrl: '/assets/osd/user_obstladen.jpg',
    category: 'Einkaufen & Lebensmittel',
    titleDe: 'Einkauf im Obstladen',
    titleEn: 'Shopping at the Fruit & Vegetable Shop',
    descriptionForPrompt:
      'A young woman in a light green jacket holding a white tote bag paying a male seller in a blue polo shirt across crates of oranges, apples, vegetables, and a counter scale in a fruit shop.',
  },
  {
    id: 'cafe_bakery',
    imageUrl: set2Bild1Cafe,
    category: 'Essen & Café',
    titleDe: 'Im Café / In der Bäckerei',
    titleEn: 'At the Café / Bakery',
    descriptionForPrompt:
      'Two women at a bright wooden neighborhood café counter; barista in striped shirt & olive apron beside pastry display case with croissants & cakes, customer in olive jacket, coffee cups on the counter.',
  },
  {
    id: 'bakery_bread_counter',
    imageUrl: genBaeckereiTheke,
    category: 'Essen & Bäckerei',
    titleDe: 'Brot kaufen in der Bäckerei',
    titleEn: 'Buying Bread at the Bakery',
    descriptionForPrompt:
      'A friendly young female baker in a striped shirt and beige apron behind a wooden bakery counter handing a brown paper bag of rolls and pretzels to a smiling male customer in a navy jacket.',
  },
  {
    id: 'cooking_kitchen',
    imageUrl: set2Bild2Kueche,
    category: 'Alltag & Wohnen',
    titleDe: 'Zusammen kochen in der Küche',
    titleEn: 'Cooking Together in the Kitchen',
    descriptionForPrompt:
      'A young man in a green shirt chopping garlic on a wooden board and a blonde woman in a striped top stirring a pot on the stove, colorful bell peppers, broccoli, and tomatoes on the counter.',
  },
  {
    id: 'train_station',
    imageUrl: set2Bild3Bahnhof,
    category: 'Reisen & Verkehr',
    titleDe: 'Am Bahnhof (Reise mit dem Zug)',
    titleEn: 'At the Train Station',
    descriptionForPrompt:
      'A man and a woman with backpacks and wheeled suitcases (red and dark blue) standing on a bright German train station platform beside a red DB regional train, platform clock and departure board visible.',
  },
  {
    id: 'ticket_counter',
    imageUrl: genFahrkartenschalter,
    category: 'Reisen & Verkehr',
    titleDe: 'Am Fahrkartenschalter',
    titleEn: 'At the Train Ticket Counter',
    descriptionForPrompt:
      'Friendly male railway clerk in navy uniform behind a glass ticket counter handing a printed ticket to a smiling woman traveler in a red jacket wearing a large backpack.',
  },
  {
    id: 'tourist_information',
    imageUrl: genTouristinfo,
    category: 'Reisen & Stadt',
    titleDe: 'An der Touristeninformation',
    titleEn: 'At the Tourist Information Desk',
    descriptionForPrompt:
      'Friendly staff member behind an information counter pointing to a folded city map while speaking with a smiling tourist couple carrying a camera and shoulder bag.',
  },
  {
    id: 'doctor_clinic',
    imageUrl: set3Bild1Arztpraxis,
    category: 'Gesundheit & Termine',
    titleDe: 'In der Arztpraxis',
    titleEn: 'At the Doctor Clinic',
    descriptionForPrompt:
      'A smiling female doctor in a white coat with stethoscope standing behind a clinic reception counter speaking with a young male patient in an olive jacket holding an appointment slip.',
  },
  {
    id: 'park_jogging',
    imageUrl: set3Bild2ParkSport,
    category: 'Freizeit & Sport',
    titleDe: 'Sport und Joggen im Park',
    titleEn: 'Sports & Jogging in the Park',
    descriptionForPrompt:
      'Three friends in sportswear (two women and one man) standing on a sunny tree-lined park path smiling and drinking water from bottles after jogging.',
  },
  {
    id: 'supermarket_shopping',
    imageUrl: set3Bild3Supermarkt,
    category: 'Einkaufen & Lebensmittel',
    titleDe: 'Im Supermarkt einkaufen',
    titleEn: 'Shopping at the Supermarket',
    descriptionForPrompt:
      'An older couple in the fresh produce aisle of a market; the woman in a green cardigan holds a woven basket while picking apples, the man in a blue sweater carries a tote bag with bread and vegetables.',
  },
  {
    id: 'clothing_store',
    imageUrl: '/assets/osd/aufgabe2_bild1.jpg',
    category: 'Einkaufen & Kleidung',
    titleDe: 'Im Kleidungsgeschäft',
    titleEn: 'In a Clothing Store',
    descriptionForPrompt:
      'Two women inside a clothing boutique surrounded by dresses on hangers, speaking together near a blue dress.',
  },
  {
    id: 'apartment_moving',
    imageUrl: '/assets/osd/aufgabe2_bild2.jpg',
    category: 'Wohnen & Umzug',
    titleDe: 'Umzug in der Wohnung',
    titleEn: 'Moving Apartment',
    descriptionForPrompt:
      'A young man and woman in an apartment with moving boxes, a rolled carpet, a plant, and a ladder, packing items together.',
  },
  {
    id: 'garden_bbq',
    imageUrl: '/assets/osd/aufgabe2_bild3.jpg',
    category: 'Freizeit & Feste',
    titleDe: 'Grillen im Garten',
    titleEn: 'Garden Barbecue',
    descriptionForPrompt:
      'People outdoors in a sunny garden around a barbecue grill; an older man with an apron and grill tongs cooking while a woman holds a plate.',
  },
  {
    id: 'hotel_reception',
    imageUrl: set4HotelRezeption,
    category: 'Reisen & Hotel',
    titleDe: 'An der Hotelrezeption',
    titleEn: 'At the Hotel Reception',
    descriptionForPrompt:
      'Friendly female receptionist in a navy blazer behind a wooden hotel desk handing a room key card to a smiling young male guest in an olive jacket with passport, backpack, and blue wheeled suitcase.',
  },
  {
    id: 'pharmacy_counter',
    imageUrl: set5ApothekeTheke,
    category: 'Gesundheit & Apotheke',
    titleDe: 'In der Apotheke',
    titleEn: 'At the Pharmacy',
    descriptionForPrompt:
      'Female pharmacist in a white lab coat standing behind a bright wooden pharmacy counter explaining dosage and handing a medicine box to a woman customer in a beige sweater.',
  },
  {
    id: 'restaurant_table',
    imageUrl: set6RestaurantTisch,
    category: 'Essen & Restaurant',
    titleDe: 'Im Restaurant bestellen',
    titleEn: 'Ordering at the Restaurant',
    descriptionForPrompt:
      'Smiling waiter in a white shirt and dark apron holding a notepad beside a wooden table where a young woman and man sit reading open menus with sparkling water.',
  },
  {
    id: 'german_class',
    imageUrl: set7DeutschkursKlasse,
    category: 'Schule & Deutschkurs',
    titleDe: 'Im Deutschkurs',
    titleEn: 'In the German Class',
    descriptionForPrompt:
      'Friendly female teacher pointing at a flipchart with German phrases while three adult students sit around a wooden classroom table with open notebooks and a textbook.',
  },
  {
    id: 'library_counter',
    imageUrl: genBibliothek,
    category: 'Schule & Bibliothek',
    titleDe: 'In der Bibliothek ausleihen',
    titleEn: 'Borrowing Books at the Library',
    descriptionForPrompt:
      'Smiling librarian in a teal cardigan and glasses scanning a hardcover book at a wooden circulation desk for a young man holding books and a library card.',
  },
  {
    id: 'office_meeting',
    imageUrl: set8BueroArbeit,
    category: 'Arbeit & Büro',
    titleDe: 'Besprechung im Büro',
    titleEn: 'Meeting at the Office',
    descriptionForPrompt:
      'Two colleagues (a man in a dark sweater and a woman in a striped shirt) sitting at an oak office desk reviewing a weekly calendar on a laptop beside coffee cups and notebooks.',
  },
  {
    id: 'post_office',
    imageUrl: set9PostPaket,
    category: 'Stadt & Post',
    titleDe: 'Auf der Post',
    titleEn: 'At the Post Office',
    descriptionForPrompt:
      'Friendly male postal clerk weighing a brown cardboard parcel on a digital scale (0.84 kg) while a blonde woman in a denim jacket hands over a stamped envelope across the counter.',
  },
  {
    id: 'flower_shop',
    imageUrl: genBlumenladen,
    category: 'Einkaufen & Geschenke',
    titleDe: 'Im Blumenladen',
    titleEn: 'In the Flower Shop',
    descriptionForPrompt:
      'Smiling florist in a green apron behind a wooden counter wrapping a colorful bouquet of tulips and sunflowers for a woman customer in a cream coat.',
  },
  {
    id: 'cinema_counter',
    imageUrl: genKinokasse,
    category: 'Freizeit & Kino',
    titleDe: 'An der Kinokasse',
    titleEn: 'At the Cinema Box Office',
    descriptionForPrompt:
      'Two smiling young friends (a woman in a yellow sweater with popcorn and a man in a denim jacket) buying movie tickets from a cheerful cashier at a cinema counter.',
  },
  {
    id: 'real_family_stroller_walk',
    imageUrl: '/assets/osd/real_family_stroller_walk.jpg',
    category: 'Familie & Freizeit',
    titleDe: 'Spaziergang im Park mit Kinderwagen',
    titleEn: 'Family Walk with Stroller in Park',
    descriptionForPrompt:
      'A smiling mother in a pink dress and father in a plaid shirt pushing a toddler in a blue stroller along a sunny tree-lined park path.',
  },
  {
    id: 'real_couple_supermarket',
    imageUrl: '/assets/osd/real_couple_supermarket.jpg',
    category: 'Einkaufen & Lebensmittel',
    titleDe: 'Paar im Supermarkt',
    titleEn: 'Couple Shopping in Supermarket',
    descriptionForPrompt:
      'A smiling young couple with a shopping cart standing in the fresh produce aisle of a supermarket; the woman inspects a package while the man pushes the cart.',
  },
  {
    id: 'real_couple_park_grill',
    imageUrl: '/assets/osd/real_couple_park_grill.jpg',
    category: 'Freizeit & Feste',
    titleDe: 'Grillen im Park',
    titleEn: 'Barbecue in the Park',
    descriptionForPrompt:
      'A smiling man with glasses and green apron holding grill tongs next to a smiling woman in a light tank top holding a bottle outdoors at a charcoal grill.',
  },
  {
    id: 'real_doctor_mother_child',
    imageUrl: '/assets/osd/real_doctor_mother_child.jpg',
    category: 'Gesundheit & Arzt',
    titleDe: 'Beim Kinderarzt',
    titleEn: 'At the Pediatrician Clinic',
    descriptionForPrompt:
      'A friendly male doctor in a white coat and green stethoscope sitting at a clinic desk speaking kindly with a young girl in a pink sweater and her mother in blue.',
  },
  {
    id: 'real_tourists_city_map',
    imageUrl: '/assets/osd/real_tourists_city_map.jpg',
    category: 'Reisen & Orientierung',
    titleDe: 'Touristen mit Stadtplan',
    titleEn: 'Tourists with a City Map',
    descriptionForPrompt:
      'A smiling couple wearing backpacks outdoors on a city street holding open a large blue folded street map while the woman points ahead.',
  },
  {
    id: 'real_car_mechanic',
    imageUrl: '/assets/osd/real_car_mechanic.jpg',
    category: 'Alltag & Auto',
    titleDe: 'In der Autowerkstatt',
    titleEn: 'At the Car Repair Shop',
    descriptionForPrompt:
      'A young woman in a denim jacket with a red backpack speaking to a smiling male mechanic in dark overalls holding a clipboard beside an open red car hood.',
  },
  {
    id: 'real_desk_map_info',
    imageUrl: '/assets/osd/real_desk_map_info.jpg',
    category: 'Reisen & Rezeption',
    titleDe: 'An der Hotelrezeption / Info',
    titleEn: 'At Hotel Reception with City Map',
    descriptionForPrompt:
      'A smiling receptionist in a dark blazer standing behind a wooden desk showing locations on a city map to a female guest in a pink blouse.',
  },
  {
    id: 'real_doctor_sore_throat',
    imageUrl: '/assets/osd/real_doctor_sore_throat.jpg',
    category: 'Gesundheit & Arzt',
    titleDe: 'Bei der Ärztin: Halsschmerzen',
    titleEn: 'At the Doctor with Sore Throat',
    descriptionForPrompt:
      'A blonde female doctor in a white coat and blue stethoscope taking notes while listening to an older woman holding her throat in pain.',
  },
  {
    id: 'real_knee_pain_bench',
    imageUrl: '/assets/osd/real_knee_pain_bench.jpg',
    category: 'Gesundheit & Alltag',
    titleDe: 'Knieschmerzen auf der Parkbank',
    titleEn: 'Knee Pain on a Park Bench',
    descriptionForPrompt:
      'An older blonde woman in a blue shirt and red sneakers sitting on a wooden park bench holding her sore knee while an older man in white T-shirt comforts her.',
  },
  {
    id: 'real_vet_dog_clinic',
    imageUrl: '/assets/osd/real_vet_dog_clinic.jpg',
    category: 'Tiere & Gesundheit',
    titleDe: 'Beim Tierarzt mit Hund',
    titleEn: 'At the Vet with a Dog',
    descriptionForPrompt:
      'A smiling female veterinarian in a white coat holding an X-ray scan beside a man in a light blue polo shirt comforting his golden Labrador dog.',
  },
  {
    id: 'real_pharmacist_woman',
    imageUrl: '/assets/osd/real_pharmacist_woman.jpg',
    category: 'Gesundheit & Apotheke',
    titleDe: 'Beratung in der Apotheke',
    titleEn: 'Consultation at the Pharmacy',
    descriptionForPrompt:
      'A female pharmacist in a white lab coat standing behind a glass counter explaining medicine dosage to a female customer in a dark red blazer.',
  },
  {
    id: 'real_butcher_counter',
    imageUrl: '/assets/osd/real_butcher_counter.jpg',
    category: 'Essen & Einkaufen',
    titleDe: 'In der Metzgerei / Fleischtheke',
    titleEn: 'At the Butcher Counter',
    descriptionForPrompt:
      'A male butcher in a white coat behind a refrigerated meat display counter showing sausages and meat cuts to a female customer pointing in a plaid shirt.',
  },
  {
    id: 'real_outdoor_veg_market',
    imageUrl: '/assets/osd/real_outdoor_veg_market.jpg',
    category: 'Essen & Markt',
    titleDe: 'Auf dem Wochenmarkt',
    titleEn: 'At the Outdoor Farmers Market',
    descriptionForPrompt:
      'A smiling man in a white shirt handing fresh green lettuce over crates of red tomatoes at a sunny outdoor market stall to a woman in a blue apron.',
  },
  {
    id: 'real_older_women_cake',
    imageUrl: '/assets/osd/real_older_women_cake.jpg',
    category: 'Alltag & Essen',
    titleDe: 'Kaffee und Kuchen zu Hause',
    titleEn: 'Older Friends Eating Cake Together',
    descriptionForPrompt:
      'Two smiling older women sitting on armchairs in a bright living room eating slices of cake on small plates while chatting together.',
  },
  {
    id: 'real_students_library_study',
    imageUrl: '/assets/osd/real_students_library_study.jpg',
    category: 'Schule & Lernen',
    titleDe: 'Zusammen lernen am Tisch',
    titleEn: 'Two Students Studying Together',
    descriptionForPrompt:
      'Two smiling young women sitting at a desk in front of full bookshelves writing in open notebooks and folders with pens.',
  },
  {
    id: 'real_bookstore_elderly',
    imageUrl: '/assets/osd/real_bookstore_elderly.jpg',
    category: 'Einkaufen & Bücher',
    titleDe: 'In der Buchhandlung',
    titleEn: 'Buying a Book at the Bookstore',
    descriptionForPrompt:
      'A smiling older man in a blue shirt handing a white book across the counter to a smiling blonde female bookseller in a yellow cardigan in front of shelves.',
  },
  {
    id: 'real_doctor_headache',
    imageUrl: '/assets/osd/real_doctor_headache.jpg',
    category: 'Gesundheit & Arbeit',
    titleDe: 'Bei der Ärztin: Kopfschmerzen',
    titleEn: 'Doctor Visit for Headache',
    descriptionForPrompt:
      'A female doctor in a white coat with stethoscope writing notes while a young man in a plaid shirt holds his forehead with a headache.',
  },
  {
    id: 'real_doctor_patient_clipboard',
    imageUrl: '/assets/osd/real_doctor_patient_clipboard.jpg',
    category: 'Gesundheit & Arzt',
    titleDe: 'Untersuchung in der Praxis',
    titleEn: 'Check-up at the Doctor Office',
    descriptionForPrompt:
      'A female doctor with short hair in a white coat holding a clipboard beside a female patient sitting in a white T-shirt and jeans on an exam table.',
  },
  {
    id: 'real_pregnant_exercise_class',
    imageUrl: '/assets/osd/real_pregnant_exercise_class.jpg',
    category: 'Gesundheit & Kurse',
    titleDe: 'Gesundheitskurs / Gymnastik',
    titleEn: 'Health & Exercise Class',
    descriptionForPrompt:
      'Two smiling pregnant women in athletic tops sitting on blue exercise balls talking inside a bright sunlit fitness room.',
  },
  {
    id: 'real_clothes_shop_shirts',
    imageUrl: '/assets/osd/real_clothes_shop_shirts.jpg',
    category: 'Einkaufen & Kleidung',
    titleDe: 'Im Kleidungsgeschäft (Hemden)',
    titleEn: 'Shopping for Shirts in Boutique',
    descriptionForPrompt:
      'A smiling female shop assistant holding two plaid shirts on hangers while showing them to a young man in a purple polo shirt with a shoulder bag.',
  },
  {
    id: 'real_shoe_store',
    imageUrl: '/assets/osd/real_shoe_store.jpg',
    category: 'Einkaufen & Schuhe',
    titleDe: 'Im Schuhgeschäft',
    titleEn: 'Trying On Shoes in Shoe Store',
    descriptionForPrompt:
      'A bearded man in a flat cap sitting on a red armchair looking at a sneaker held by a smiling female sales assistant beside shoe boxes.',
  },
  {
    id: 'real_phone_store',
    imageUrl: '/assets/osd/real_phone_store.jpg',
    category: 'Einkaufen & Technik',
    titleDe: 'Im Elektronikgeschäft',
    titleEn: 'Buying Smartphone in Electronics Store',
    descriptionForPrompt:
      'A smiling man with glasses holding a white tablet and a blonde woman in a striped sweater holding a smartphone in front of phone display shelves.',
  },
  {
    id: 'real_sofa_friends_talk',
    imageUrl: '/assets/osd/real_sofa_friends_talk.jpg',
    category: 'Freizeit & Freunde',
    titleDe: 'Freundinnen auf dem Sofa',
    titleEn: 'Friends Talking on Living Room Sofa',
    descriptionForPrompt:
      'Two young women sitting cross-legged on a light gray living room sofa having an animated conversation beside a red mug, books, and tablet.',
  },
  {
    id: 'real_couple_sofa_tv',
    imageUrl: '/assets/osd/real_couple_sofa_tv.jpg',
    category: 'Freizeit & Zuhause',
    titleDe: 'Fernsehen im Wohnzimmer',
    titleEn: 'Couple Watching TV on Sofa',
    descriptionForPrompt:
      'A young woman and man sitting together on a gray sofa in a modern white living room using a remote control while watching pyramids on a large flat-screen TV.',
  },
  {
    id: 'real_women_snacks_store',
    imageUrl: '/assets/osd/real_women_snacks_store.jpg',
    category: 'Einkaufen & Freizeit',
    titleDe: 'Snacks im Geschäft aussuchen',
    titleEn: 'Choosing Snacks in Store',
    descriptionForPrompt:
      'Two smiling young women standing beside snack shelves comparing bags of chips before a movie night.',
  },
  {
    id: 'real_supermarket_staff_basket',
    imageUrl: '/assets/osd/real_supermarket_staff_basket.jpg',
    category: 'Einkaufen & Service',
    titleDe: 'Frage im Supermarkt',
    titleEn: 'Asking Staff in Supermarket',
    descriptionForPrompt:
      'A smiling customer in a denim jacket holding a green-lined shopping basket talking to a supermarket employee in a dark vest holding a notepad.',
  },
  {
    id: 'fitness_gym_trainer',
    imageUrl: set16Fitnessstudio,
    category: 'Sport & Freizeit',
    titleDe: 'Training im Fitnessstudio',
    titleEn: 'Workout at the Fitness Gym',
    descriptionForPrompt:
      'A smiling young man in a gray t-shirt holding a blue water bottle speaking with a female trainer holding a clipboard beside treadmills and weights in a bright gym.',
  },
  {
    id: 'ice_cream_parlor',
    imageUrl: set18Eisdiele,
    category: 'Essen & Eisdiele',
    titleDe: 'In der Eisdiele',
    titleEn: 'At the Ice Cream Parlor',
    descriptionForPrompt:
      'A smiling blonde mother and young boy pointing at colorful gelato inside a curved glass case while a smiling female server in a striped shirt and beige apron holds a pink ice cream cone.',
  },
  {
    id: 'language_school_break',
    imageUrl: set19SprachschulePause,
    category: 'Schule & Sprachkurs',
    titleDe: 'Pause in der Sprachschule',
    titleEn: 'Break at the Language School',
    descriptionForPrompt:
      'Three smiling adult learners sitting around a wooden cafe table with coffee mugs, notebooks, and textbooks talking cheerfully in a bright language school lounge.',
  },
  {
    id: 'job_interview_office',
    imageUrl: set19BewerbungBuero,
    category: 'Arbeit & Bewerbung',
    titleDe: 'Vorstellungsgespräch im Büro',
    titleEn: 'Job Interview in the Office',
    descriptionForPrompt:
      'A smiling female manager in a navy blazer with laptops and a Bewerbung folder talking across an oak desk with a smiling young man in a light blue shirt holding a pen.',
  },
  {
    id: 'airport_checkin_counter',
    imageUrl: set20FlughafenSchalter,
    category: 'Reisen & Flughafen',
    titleDe: 'Am Flughafen-Schalter',
    titleEn: 'At the Airport Check-in Counter',
    descriptionForPrompt:
      'A smiling female airline clerk in a navy uniform checking a red passport and boarding pass for a smiling young woman traveler in an olive jacket beside a blue wheeled suitcase and backpacks.',
  },
  {
    id: 'lake_camping_tent',
    imageUrl: set20CampingSee,
    category: 'Urlaub & Camping',
    titleDe: 'Camping am See',
    titleEn: 'Camping by the Lake',
    descriptionForPrompt:
      'A smiling woman in an orange jacket and man in a blue fleece jacket pitching a green dome tent beside two hiking backpacks and a small camp table next to a calm alpine lake.',
  },
  {
    id: 'bus_stop_waiting',
    imageUrl: set12Bushaltestelle,
    category: 'Reisen & Verkehr',
    titleDe: 'An der Bushaltestelle',
    titleEn: 'Waiting at the Bus Stop',
    descriptionForPrompt:
      'A woman in a blue coat beside a brown suitcase and a man in a red sweater waiting at a German bus shelter with yellow-green H sign and timetable as a yellow city bus approaches.',
  },
  {
    id: 'dentist_reception_desk',
    imageUrl: set13ZahnarztEmpfang,
    category: 'Gesundheit & Zahnarzt',
    titleDe: 'Am Empfang der Zahnarztpraxis',
    titleEn: 'At the Dental Clinic Reception',
    descriptionForPrompt:
      'A smiling female receptionist with glasses in light blue medical scrubs behind a white desk with monitor, houseplant, tooth poster, and yellow slips speaking with a male patient in a green sweater.',
  },
  {
    id: 'language_tandem_cafe',
    imageUrl: set19Sprachtandem,
    category: 'Schule & Lernen',
    titleDe: 'Sprachtandem im Café',
    titleEn: 'Language Tandem at Study Café',
    descriptionForPrompt:
      'Two smiling adults sitting at a wooden table beside a bright window: a woman in a purple sweater pointing at a yellow textbook and a man in a blue sweater holding a pen over a white notebook with two coffee cups.',
  },
  {
    id: 'stationery_store_counter',
    imageUrl: set19Schreibwaren,
    category: 'Einkaufen & Büro',
    titleDe: 'Im Schreibwarengeschäft',
    titleEn: 'At the Stationery Store',
    descriptionForPrompt:
      'A smiling male customer in a red sweater holding a yellow notebook across a wooden counter to a female shop assistant in a green sweater in front of shelves of binders and pens.',
  },
  {
    id: 'rainy_street_umbrellas',
    imageUrl: set20RegenSchirme,
    category: 'Wetter & Alltag',
    titleDe: 'Spaziergang im Regen',
    titleEn: 'Walking in the Rain with Umbrellas',
    descriptionForPrompt:
      'A smiling woman in a yellow jacket holding a red umbrella walking beside a man in a blue jacket holding a green umbrella on a wet cobblestone street on a rainy overcast day.',
  },
  {
    id: 'travel_agency_counter',
    imageUrl: set20Reisebuero,
    category: 'Urlaub & Reisebüro',
    titleDe: 'Im Reisebüro',
    titleEn: 'At the Travel Agency',
    descriptionForPrompt:
      'A smiling female travel agent in a blue blazer pointing to holiday brochures on a desk while advising a male customer in a red sweater in front of mountain and beach vacation posters.',
  },
];

export const BUILTIN_SET_2_PHOTOS = {
  bubbles: '/assets/osd/set2_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/user_students_park.jpg',
  bild2: '/assets/osd/user_road_map_car.jpg',
  bild3: '/assets/osd/user_obstladen.jpg',
  rollenspiel: set2Bild1Cafe,
};

export const BUILTIN_SET_3_PHOTOS = {
  bubbles: '/assets/osd/set3_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/real_family_stroller_walk.jpg',
  bild2: '/assets/osd/real_couple_supermarket.jpg',
  bild3: '/assets/osd/real_couple_park_grill.jpg',
  rollenspiel: '/assets/osd/real_doctor_mother_child.jpg',
};

export const BUILTIN_SET_4_PHOTOS = {
  bubbles: '/assets/osd/set4_aufgabe1_bubbles.jpg',
  bild1: set2Bild3Bahnhof,
  bild2: '/assets/osd/real_tourists_city_map.jpg',
  bild3: '/assets/osd/real_car_mechanic.jpg',
  rollenspiel: '/assets/osd/real_desk_map_info.jpg',
};

export const BUILTIN_SET_5_PHOTOS = {
  bubbles: '/assets/osd/set5_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/real_doctor_sore_throat.jpg',
  bild2: '/assets/osd/real_knee_pain_bench.jpg',
  bild3: '/assets/osd/real_vet_dog_clinic.jpg',
  rollenspiel: '/assets/osd/real_pharmacist_woman.jpg',
};

export const BUILTIN_SET_6_PHOTOS = {
  bubbles: '/assets/osd/set6_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/real_butcher_counter.jpg',
  bild2: '/assets/osd/real_outdoor_veg_market.jpg',
  bild3: '/assets/osd/real_older_women_cake.jpg',
  rollenspiel: set6RestaurantTisch,
};

export const BUILTIN_SET_7_PHOTOS = {
  bubbles: '/assets/osd/set7_aufgabe1_bubbles.jpg',
  bild1: set7DeutschkursKlasse,
  bild2: '/assets/osd/real_students_library_study.jpg',
  bild3: '/assets/osd/real_bookstore_elderly.jpg',
  rollenspiel: genBibliothek,
};

export const BUILTIN_SET_8_PHOTOS = {
  bubbles: '/assets/osd/set8_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/real_doctor_headache.jpg',
  bild2: '/assets/osd/real_doctor_patient_clipboard.jpg',
  bild3: '/assets/osd/real_pregnant_exercise_class.jpg',
  rollenspiel: set8BueroArbeit,
};

export const BUILTIN_SET_9_PHOTOS = {
  bubbles: '/assets/osd/set9_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/real_clothes_shop_shirts.jpg',
  bild2: '/assets/osd/real_shoe_store.jpg',
  bild3: '/assets/osd/real_phone_store.jpg',
  rollenspiel: set9PostPaket,
};

export const BUILTIN_SET_10_PHOTOS = {
  bubbles: '/assets/osd/set10_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/real_sofa_friends_talk.jpg',
  bild2: '/assets/osd/real_couple_sofa_tv.jpg',
  bild3: '/assets/osd/real_women_snacks_store.jpg',
  rollenspiel: genKinokasse,
};

export const BUILTIN_SET_11_PHOTOS = {
  bubbles: '/assets/osd/set11_aufgabe1_bubbles.jpg',
  bild1: genBaeckereiTheke,
  bild2: set2Bild2Kueche,
  bild3: set3Bild3Supermarkt,
  rollenspiel: '/assets/osd/real_supermarket_staff_basket.jpg',
};

export const BUILTIN_SET_12_PHOTOS = {
  bubbles: '/assets/osd/set12_aufgabe1_bubbles.jpg',
  bild1: genFahrkartenschalter,
  bild2: genTouristinfo,
  bild3: set12Bushaltestelle,
  rollenspiel: set4HotelRezeption,
};

export const BUILTIN_SET_13_PHOTOS = {
  bubbles: '/assets/osd/set13_aufgabe1_bubbles.jpg',
  bild1: set3Bild2ParkSport,
  bild2: set13ZahnarztEmpfang,
  bild3: set5ApothekeTheke,
  rollenspiel: set3Bild1Arztpraxis,
};

export const BUILTIN_SET_14_PHOTOS = {
  bubbles: '/assets/osd/set14_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/scene_umzug_wohnzimmer.svg',
  bild2: '/assets/osd/scene_hausmeister_reparatur.svg',
  bild3: '/assets/osd/scene_hund_spaziergang.svg',
  rollenspiel: '/assets/osd/scene_moebelhaus_sofa.svg',
};

export const BUILTIN_SET_15_PHOTOS = {
  bubbles: '/assets/osd/set15_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/scene_kiosk_zeitung.svg',
  bild2: '/assets/osd/scene_museum_ticket.svg',
  bild3: '/assets/osd/scene_buchhandlung.svg',
  rollenspiel: '/assets/osd/scene_bank_schalter.svg',
};

export const BUILTIN_SET_16_PHOTOS = {
  bubbles: '/assets/osd/set16_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/scene_fahrrad_ausflug.svg',
  bild2: '/assets/osd/scene_musik_konzert.svg',
  bild3: set16Fitnessstudio,
  rollenspiel: '/assets/osd/scene_schwimmbad_kasse.svg',
};

export const BUILTIN_SET_17_PHOTOS = {
  bubbles: '/assets/osd/set17_aufgabe1_bubbles.jpg',
  bild1: genBlumenladen,
  bild2: '/assets/osd/scene_geburtstag_kuchen.svg',
  bild3: '/assets/osd/scene_optiker_brille.svg',
  rollenspiel: '/assets/osd/scene_friseur_salon.svg',
};

export const BUILTIN_SET_18_PHOTOS = {
  bubbles: '/assets/osd/set18_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/scene_picknick_park.svg',
  bild2: '/assets/osd/scene_fruehstueck_terrasse.svg',
  bild3: '/assets/osd/scene_geschenkeladen_spielzeug.svg',
  rollenspiel: set18Eisdiele,
};

export const BUILTIN_SET_19_PHOTOS = {
  bubbles: '/assets/osd/set19_aufgabe1_bubbles.jpg',
  bild1: set19SprachschulePause,
  bild2: set19Sprachtandem,
  bild3: set19Schreibwaren,
  rollenspiel: set19BewerbungBuero,
};

export const BUILTIN_SET_20_PHOTOS = {
  bubbles: '/assets/osd/set20_aufgabe1_bubbles.jpg',
  bild1: set20CampingSee,
  bild2: set20RegenSchirme,
  bild3: set20Reisebuero,
  rollenspiel: set20FlughafenSchalter,
};

const SET1_BUBBLE_SLOTS: ReadonlyArray<{ cx: number; cy: number; maxW: number }> = [
  { cx: 627, cy: 52, maxW: 192 },  // TopCenter
  { cx: 932, cy: 93, maxW: 214 },  // TopRight
  { cx: 373, cy: 152, maxW: 204 }, // MidLeft
  { cx: 960, cy: 207, maxW: 184 }, // MidRight
  { cx: 280, cy: 361, maxW: 290 }, // BotLeft (wide)
  { cx: 878, cy: 400, maxW: 290 }, // BotRight (wide)
];

function assignTopicsToSet1Slots(topics: string[]): string[] {
  const clean = [
    topics[0] || 'Name?',
    topics[1] || 'Wohnort?',
    topics[2] || 'Sprachen?',
    topics[3] || 'Mein Beruf ...',
    topics[4] || 'Freizeit?',
    topics[5] || 'Familie?',
  ].map((t) => String(t).trim().slice(0, 26));

  // Route the longest labels to the widest bottom bubbles (4 & 5) and shortest to MidRight (3) & TopCenter (0)
  const sortedByLen = [...clean].sort((a, b) => a.length - b.length);
  return [
    sortedByLen[1], // slot 0 TopCenter (maxW 192)
    sortedByLen[3], // slot 1 TopRight  (maxW 214)
    sortedByLen[2], // slot 2 MidLeft   (maxW 204)
    sortedByLen[0], // slot 3 MidRight  (maxW 184)
    sortedByLen[5], // slot 4 BotLeft   (maxW 290)
    sortedByLen[4], // slot 5 BotRight  (maxW 290)
  ];
}

function drawSet1TemplateWithTopics(
  templateImg: HTMLImageElement,
  topics: string[]
): string | null {
  if (typeof document === 'undefined') return null;
  const W = templateImg.naturalWidth || 1200;
  const H = templateImg.naturalHeight || 457;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);
  ctx.drawImage(templateImg, 0, 0, W, H);

  const slotted = assignTopicsToSet1Slots(topics);
  const scaleX = W / 1200;
  const scaleY = H / 457;

  ctx.fillStyle = '#111827';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < SET1_BUBBLE_SLOTS.length; i++) {
    const slot = SET1_BUBBLE_SLOTS[i];
    const label = slotted[i];
    let pt = Math.round(24 * scaleX);
    const maxW = slot.maxW * scaleX;
    ctx.font = `bold ${pt}px "Noto Sans", Arial, Helvetica, sans-serif`;
    while (ctx.measureText(label).width > maxW && pt > 14) {
      pt -= 1;
      ctx.font = `bold ${pt}px "Noto Sans", Arial, Helvetica, sans-serif`;
    }
    ctx.fillText(label, slot.cx * scaleX, slot.cy * scaleY);
  }

  return canvas.toDataURL('image/jpeg', 0.92);
}

/**
 * Renders Aufgabe 1 Topic Bubbles directly onto Set 1's clean artwork template
 * (`/assets/osd/aufgabe1_template.png`) so every AI-generated exam shares the
 * exact same illustration style as Exam Set 1.
 */
export async function renderAufgabe1BubblesFromTemplate(topics: string[]): Promise<string> {
  if (typeof document === 'undefined' || typeof Image === 'undefined') {
    return '/assets/osd/aufgabe1_bubbles.jpg';
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const rendered = drawSet1TemplateWithTopics(img, topics);
      resolve(rendered || renderAufgabe1BubblesPngDataUrl(topics));
    };
    img.onerror = () => {
      resolve(renderAufgabe1BubblesPngDataUrl(topics));
    };
    img.src = '/assets/osd/aufgabe1_template.png';
  });
}

/**
 * Synchronous Set-1-style Aufgabe 1 fallback renderer onto Canvas
 * (stylized face with red lips contour + 6 rounded speech bubbles matching Set 1 layout).
 */
export function renderAufgabe1BubblesPngDataUrl(topics: string[]): string {
  const slotted = assignTopicsToSet1Slots(topics);

  if (typeof document === 'undefined') {
    return '/assets/osd/aufgabe1_bubbles.jpg';
  }

  const W = 1200;
  const H = 457;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '/assets/osd/aufgabe1_bubbles.jpg';

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);

  // Subtle Set-1 rounded outer card border
  ctx.strokeStyle = '#d1d5db';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(8, 6, W - 16, H - 12, 22);
  ctx.stroke();

  // Stylized Set-1 hair/neck contour (left) & chin/nose + red lips
  ctx.save();
  ctx.fillStyle = '#1f2937';
  ctx.beginPath();
  ctx.moveTo(322, 185);
  ctx.lineTo(445, 178);
  ctx.lineTo(492, 250);
  ctx.lineTo(548, 338);
  ctx.bezierCurveTo(600, 392, 700, 394, 895, 315);
  ctx.bezierCurveTo(705, 404, 595, 405, 535, 348);
  ctx.lineTo(475, 260);
  ctx.lineTo(322, 290);
  ctx.closePath();
  ctx.fill();

  // Nose contour
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(605, 204);
  ctx.bezierCurveTo(632, 226, 678, 226, 728, 226);
  ctx.stroke();

  // Red painted lips
  ctx.fillStyle = '#c8281c';
  ctx.beginPath();
  ctx.moveTo(555, 258);
  ctx.bezierCurveTo(598, 268, 635, 272, 650, 278);
  ctx.bezierCurveTo(680, 274, 722, 286, 780, 304);
  ctx.bezierCurveTo(720, 304, 675, 302, 635, 294);
  ctx.bezierCurveTo(595, 286, 575, 272, 555, 258);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(568, 276);
  ctx.bezierCurveTo(610, 326, 668, 332, 725, 314);
  ctx.bezierCurveTo(668, 342, 600, 336, 568, 276);
  ctx.fill();
  ctx.restore();

  const bubbles: Array<{ x: number; y: number; w: number; h: number; tail: [number, number, number, number, number, number] }> = [
    { x: 506, y: 14, w: 244, h: 78, tail: [560, 82, 595, 158, 595, 86] },
    { x: 794, y: 60, w: 274, h: 66, tail: [812, 114, 766, 166, 845, 122] },
    { x: 242, y: 112, w: 260, h: 80, tail: [452, 178, 522, 224, 474, 156] },
    { x: 844, y: 170, w: 230, h: 72, tail: [965, 232, 940, 282, 1005, 226] },
    { x: 102, y: 318, w: 356, h: 86, tail: [446, 356, 576, 326, 448, 374] },
    { x: 694, y: 354, w: 362, h: 90, tail: [835, 358, 840, 316, 865, 358] },
  ];

  bubbles.forEach((b, i) => {
    const r = b.h / 2;
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#6b7280';
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(b.tail[0], b.tail[1]);
    ctx.lineTo(b.tail[2], b.tail[3]);
    ctx.lineTo(b.tail[4], b.tail[5]);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.roundRect(b.x, b.y, b.w, b.h, r);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(b.x + 2, b.y + 2, b.w - 4, b.h - 4, Math.max(6, r - 2));
    ctx.fill();

    const label = slotted[i];
    ctx.fillStyle = '#111827';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let pt = 24;
    const maxW = b.w - 36;
    ctx.font = `bold ${pt}px "Noto Sans", Arial, Helvetica, sans-serif`;
    while (ctx.measureText(label).width > maxW && pt > 14) {
      pt -= 1;
      ctx.font = `bold ${pt}px "Noto Sans", Arial, Helvetica, sans-serif`;
    }
    ctx.fillText(label, b.x + b.w / 2, b.y + b.h / 2 + 1);
    ctx.restore();
  });

  return canvas.toDataURL('image/png');
}

/**
 * Strips any potentially active scripts/event handlers/external links from generated SVG
 * before safely rasterizing via isolated Blob onto Canvas.
 */
export function sanitizeSvgMarkup(rawSvg: string): string | null {
  const startIdx = rawSvg.indexOf('<svg');
  const endIdx = rawSvg.lastIndexOf('</svg>');
  if (startIdx === -1 || endIdx === -1) return null;

  let cleaned = rawSvg.slice(startIdx, endIdx + 6);
  cleaned = cleaned
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(['"])[\s\S]*?\1/gi, '')
    .replace(/\s(href|xlink:href)\s*=\s*(['"])\s*(?:javascript:|https?:|\/\/)[^'"]*\2/gi, '');

  if (!/viewBox\s*=/.test(cleaned)) {
    cleaned = cleaned.replace('<svg', '<svg viewBox="0 0 800 600"');
  }
  if (!/xmlns\s*=/.test(cleaned)) {
    cleaned = cleaned.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  return cleaned;
}

/**
 * Converts a sanitized SVG string into a compressed 4:3 JPEG data URL (800x600)
 * so jsPDF, DOCX, HTML, and localStorage handle it reliably.
 */
export async function rasterizeSvgTo4x3Jpeg(
  rawSvg: string,
  fallbackUrl?: string
): Promise<string> {
  const cleanSvg = sanitizeSvgMarkup(rawSvg);
  if (!cleanSvg || typeof document === 'undefined') {
    return fallbackUrl || '/assets/osd/aufgabe2_bild1.jpg';
  }

  return new Promise((resolve) => {
    const blob = new Blob([cleanSvg], { type: 'image/svg+xml;charset=utf-8' });
    const objUrl = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 600;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(objUrl);
          resolve(fallbackUrl || '/assets/osd/aufgabe2_bild1.jpg');
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 800, 600);
        ctx.drawImage(img, 0, 0, 800, 600);
        URL.revokeObjectURL(objUrl);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      } catch {
        URL.revokeObjectURL(objUrl);
        resolve(fallbackUrl || '/assets/osd/aufgabe2_bild1.jpg');
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      resolve(fallbackUrl || '/assets/osd/aufgabe2_bild1.jpg');
    };
    img.src = objUrl;
  });
}

/**
 * Compresses any uploaded image File into a crisp 4:3 (800x600) JPEG data URL.
 */
export async function compressUploadedPhotoTo4x3(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 600;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 800, 600);

        const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
        const targetRatio = 800 / 600;
        let drawW = 800;
        let drawH = 600;
        let drawX = 0;
        let drawY = 0;
        if (imgRatio > targetRatio) {
          drawH = 800 / imgRatio;
          drawY = (600 - drawH) / 2;
        } else {
          drawW = 600 * imgRatio;
          drawX = (800 - drawW) / 2;
        }
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export interface A2PlanningRowSpec {
  question: string;
  options: [string, string, string];
  accents?: [string, string, string];
}

/**
 * Draws a crisp, authentic ÖSD Zertifikat A2 Aufgabe 2 planning board (4 rows x 3 option cards)
 * matching the official "Gemeinsam eine Aufgabe lösen" exam sheet layout.
 */
export function renderA2PlanningGridPngDataUrl(
  boardTitle: string,
  rows: A2PlanningRowSpec[],
  footerHint = 'Bereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.'
): string {
  if (typeof document === 'undefined') {
    return '/assets/aistudio/Screenshot_20261209-133058_de8b15a8.jpg';
  }

  const W = 1120;
  const H = 820;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '/assets/aistudio/Screenshot_20261209-133058_de8b15a8.jpg';

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);

  // Outer card frame (solid academic border)
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(14, 14, W - 28, H - 56, 12);
  ctx.stroke();

  // Header band
  ctx.fillStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.roundRect(28, 26, W - 56, 50, 6);
  ctx.fill();
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 26px "Noto Sans", Arial, Helvetica, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(boardTitle, W / 2, 52);

  const labelColW = 248;
  const colsX = [285, 558, 831];
  const cardW = 245;
  const startY = 98;
  const rowStride = 160;

  const defaultPalette = ['#e0f2fe', '#fef3c7', '#dcfce7', '#fce7f3', '#ede9fe', '#ffedd5'];
  const defaultStrokes = ['#0284c7', '#d97706', '#16a34a', '#db2777', '#7c3aed', '#ea580c'];

  const drawVectorBadge = (
    cx: number,
    cy: number,
    label: string,
    accentFill: string,
    accentStroke: string,
    seed: number
  ) => {
    const low = label.toLowerCase();
    ctx.save();
    ctx.fillStyle = accentFill;
    ctx.strokeStyle = accentStroke;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = accentStroke;
    ctx.fillStyle = accentStroke;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (/wann|tag|abend|nachmittag|vormittag|wochenende|uhr|zeit|samstag|sonntag|freitag/.test(low)) {
      // Clock / calendar motif
      ctx.beginPath();
      ctx.arc(cx, cy, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy - 10);
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + 8, cy + 4);
      ctx.stroke();
    } else if (/essen|speisen|buffet|kuchen|kochen|grill|salat|suppe|restaurant|café/.test(low)) {
      // Plate + fork/knife motif
      ctx.beginPath();
      ctx.arc(cx, cy, 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.stroke();
    } else if (/getränk|trink|saft|kaffee|tee|cola|wasser/.test(low)) {
      // Cup / glass motif
      ctx.strokeRect(cx - 10, cy - 12, 18, 24);
      ctx.beginPath();
      ctx.arc(cx + 11, cy, 5, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
    } else if (/musik|gitarre|singen|tanz|party|fest/.test(low)) {
      // Musical note motif
      ctx.beginPath();
      ctx.arc(cx - 6, cy + 10, 5, 0, Math.PI * 2);
      ctx.arc(cx + 8, cy + 6, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - 1, cy + 10);
      ctx.lineTo(cx - 1, cy - 12);
      ctx.lineTo(cx + 13, cy - 16);
      ctx.lineTo(cx + 13, cy + 6);
      ctx.stroke();
    } else if (/bus|zug|bahn|auto|fahrrad|reisen|fahren/.test(low)) {
      // Transit wheel/train motif
      ctx.strokeRect(cx - 16, cy - 12, 32, 18);
      ctx.beginPath();
      ctx.arc(cx - 9, cy + 11, 4, 0, Math.PI * 2);
      ctx.arc(cx + 9, cy + 11, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (/ort|wo|park|haus|schule|berg|see|stadt|land|raum|sportplatz|halle/.test(low)) {
      // Location pin / house / mountain motif
      ctx.beginPath();
      ctx.moveTo(cx - 18, cy + 12);
      ctx.lineTo(cx - 4, cy - 12);
      ctx.lineTo(cx + 6, cy + 4);
      ctx.lineTo(cx + 12, cy - 6);
      ctx.lineTo(cx + 18, cy + 12);
      ctx.closePath();
      ctx.stroke();
    } else if (/\?|\bnoch etwas|\bwas noch/.test(low)) {
      ctx.font = 'bold 34px "Noto Sans", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('?', cx, cy + 2);
    } else {
      // Checklist / star badge fallback
      const n = (seed % 3) + 1;
      ctx.beginPath();
      if (n === 1) {
        ctx.arc(cx, cy, 13, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - 6, cy);
        ctx.lineTo(cx - 1, cy + 5);
        ctx.lineTo(cx + 8, cy - 5);
        ctx.stroke();
      } else {
        ctx.rect(cx - 13, cy - 11, 26, 22);
        ctx.stroke();
      }
    }
    ctx.restore();
  };

  rows.slice(0, 4).forEach((row, rIdx) => {
    const y = startY + rIdx * rowStride;

    // Subtle horizontal separator between rows
    if (rIdx > 0) {
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(30, y - 10);
      ctx.lineTo(W - 30, y - 10);
      ctx.stroke();
    }

    // Left prompt question
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 21px "Noto Sans", Arial, Helvetica, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const qWords = row.question.split(/\s+/);
    const qLines: string[] = [];
    let qCur = '';
    for (const w of qWords) {
      const test = qCur ? `${qCur} ${w}` : w;
      if (ctx.measureText(test).width > labelColW - 30 && qCur) {
        qLines.push(qCur);
        qCur = w;
      } else {
        qCur = test;
      }
    }
    if (qCur) qLines.push(qCur);
    qLines.forEach((ln, li) => {
      const ly = y + 72 + (li - (qLines.length - 1) / 2) * 26;
      ctx.fillText(ln, 38, ly);
    });

    // 3 option cards
    row.options.forEach((opt, cIdx) => {
      const cx = colsX[cIdx];
      const boxH = 112;
      const boxY = y + 28;

      // Top caption above card
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 17px "Noto Sans", Arial, Helvetica, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(opt, cx + cardW / 2, y + 12, cardW - 6);

      // Card container with soft shadow
      ctx.save();
      ctx.shadowColor = 'rgba(15, 23, 42, 0.10)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 3;
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cx, boxY, cardW, boxH, 12);
      ctx.fill();
      ctx.restore();
      ctx.stroke();

      const paletteIdx = (rIdx * 3 + cIdx) % defaultPalette.length;
      drawVectorBadge(
        cx + cardW / 2,
        boxY + boxH / 2,
        opt,
        defaultPalette[paletteIdx],
        defaultStrokes[paletteIdx],
        rIdx * 3 + cIdx
      );
    });
  });

  // Official prep instruction footer
  ctx.fillStyle = '#334155';
  ctx.font = 'italic 17px "Noto Sans", Arial, Helvetica, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(footerHint, 28, H - 20);

  return canvas.toDataURL('image/png');
}

