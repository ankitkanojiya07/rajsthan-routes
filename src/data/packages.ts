import type { PackageSlug, TourPackage } from "./types";

/** Rate rows used until real prices are entered. Replace per package. */
const emptyPrices = (): TourPackage["prices"] => [
  { tier: "Standard (3★)", pax2: null, pax4: null, pax6: null },
  { tier: "Deluxe (4★)", pax2: null, pax4: null, pax6: null },
  { tier: "Heritage / Luxury", pax2: null, pax4: null, pax6: null },
];

export const packageIncludes = [
  "Hotel stays with daily breakfast",
  "Private AC car for the whole trip: sedan for 2, SUV for 3–4, Tempo Traveller for 5+",
  "Driver allowance, tolls, parking and state taxes",
  "Airport or railway station pickup and drop",
  "A trip manager on WhatsApp before and during the tour",
];

export const packageExcludes = [
  "Flights and train tickets",
  "Monument entry and camera fees",
  "Guide charges, unless listed in the itinerary",
  "Lunch and dinner, unless listed",
  "Tips and personal expenses",
  "Anything not listed under Includes",
];

export const packages: TourPackage[] = [
  {
    slug: "golden-triangle-udaipur-tour",
    name: "Golden Triangle with Udaipur",
    nights: 7,
    days: 8,
    route: ["Delhi", "Agra", "Jaipur", "Udaipur"],
    startCity: "Delhi",
    types: ["Heritage", "Family"],
    image: "taj-mahal",
    summary: "The Taj Mahal, Jaipur's forts and Udaipur's lakes in one first trip.",
    metaTitle: "Golden Triangle Tour with Udaipur, 8 Days | RajasthanRoutes",
    metaDescription:
      "Delhi, Agra (Taj Mahal), Jaipur and Udaipur in 8 days by private car. Day-wise itinerary, hotels and prices per person.",
    h1: "Golden Triangle Tour with Udaipur: 7 Nights / 8 Days",
    intro: [
      "The classic first trip to India: the Taj Mahal, Jaipur's forts and Udaipur's lakes. The Delhi–Agra–Jaipur leg is by car; Jaipur to Udaipur is a 1-hour flight or a 6-hour drive.",
    ],
    highlights: [
      "Taj Mahal at sunrise and sunset from Mehtab Bagh",
      "Amber Fort, City Palace and Jantar Mantar in Jaipur",
      "Sunset boat ride on Lake Pichola",
      "Abhaneri stepwell and Fatehpur Sikri on the drive",
    ],
    itinerary: [
      { day: 1, title: "Arrive in Delhi", text: "Pickup from the airport or station. Afternoon at Humayun's Tomb and India Gate." },
      { day: 2, title: "Delhi", text: "Old Delhi rickshaw ride, Jama Masjid, Red Fort (outside), Qutub Minar." },
      { day: 3, title: "Delhi to Agra (230 km, 3.5 hrs)", text: "Agra Fort in the afternoon, then sunset at Mehtab Bagh across the river from the Taj." },
      { day: 4, title: "Agra to Jaipur (240 km, 5 hrs)", text: "Taj Mahal at sunrise. Fatehpur Sikri and the Abhaneri stepwell on the way. A long but varied day." },
      { day: 5, title: "Jaipur", text: "Amber Fort, City Palace, Jantar Mantar, Hawa Mahal, evening in the bazaars." },
      { day: 6, title: "Jaipur to Udaipur", text: "Flight or drive. Evening boat ride on Lake Pichola." },
      { day: 7, title: "Udaipur", text: "City Palace, Saheliyon ki Bari, Bagore ki Haveli dance show." },
      { day: 8, title: "Departure", text: "Drop at Udaipur airport." },
    ],
    priceFrom: null,
    prices: emptyPrices(),
    notes: [
      "The Taj Mahal is closed on Fridays. We plan the Agra days around that.",
      "The Jaipur–Udaipur flight is not included; we can book it or swap it for a 6-hour drive.",
    ],
    addOns: ["Add 2 nights in Ranthambore between Agra and Jaipur for tiger safaris"],
    destinations: ["jaipur", "udaipur"],
    faqs: [
      { q: "Can I add Ranthambore to this tour?", a: "Yes. Add 2 nights in Ranthambore between Agra and Jaipur for 3 safaris. The drive from Agra to Ranthambore is about 5.5 hours." },
      { q: "Is the Jaipur to Udaipur flight included?", a: "No, flights are quoted separately because fares change daily. You can also drive: about 400 km and 6 hours, with a lunch stop." },
      { q: "Which day should I avoid in Agra?", a: "Friday, when the Taj Mahal is closed. Tell us your arrival date and we arrange the route so Agra falls on another day." },
    ],
  },
  {
    slug: "royal-rajasthan-tour",
    name: "Royal Rajasthan Tour",
    nights: 11,
    days: 12,
    route: ["Delhi", "Jaipur", "Pushkar", "Jodhpur", "Jaisalmer", "Jodhpur", "Ranakpur", "Udaipur"],
    startCity: "Delhi",
    types: ["Heritage", "Desert", "Family"],
    image: "jaisalmer",
    summary: "Forts, the Thar Desert and the lakes, with a dune camp night.",
    metaTitle: "Royal Rajasthan Tour Package, 12 Days | RajasthanRoutes",
    metaDescription:
      "Jaipur, Pushkar, Jodhpur, Jaisalmer, Ranakpur and Udaipur in 12 days. Desert camp night included. Itinerary and prices.",
    h1: "Royal Rajasthan Tour: 11 Nights / 12 Days",
    intro: [
      "The full western Rajasthan loop: forts, the Thar Desert and the lakes, with two nights in most places so you are not packing every morning.",
    ],
    highlights: [
      "A night in a desert camp at Sam sand dunes",
      "Mehrangarh Fort and the blue city of Jodhpur",
      "Evening aarti on the Pushkar ghats",
      "Ranakpur Jain temple on the way to Udaipur",
    ],
    itinerary: [
      { day: 1, title: "Delhi to Jaipur (280 km, 5 hrs)", text: "Pickup in Delhi, drive to Jaipur, evening at leisure." },
      { day: 2, title: "Jaipur", text: "Amber Fort, City Palace, Hawa Mahal, sunset at Nahargarh." },
      { day: 3, title: "Jaipur to Pushkar (145 km, 3 hrs)", text: "Ghats and the Brahma Temple, evening aarti on the lake." },
      { day: 4, title: "Pushkar to Jodhpur (190 km, 3.5 hrs)", text: "Afternoon in the Clock Tower market." },
      { day: 5, title: "Jodhpur", text: "Mehrangarh Fort, Jaswant Thada, blue city walk." },
      { day: 6, title: "Jodhpur to Jaisalmer (285 km, 5 hrs)", text: "Evening at Gadisar Lake." },
      { day: 7, title: "Jaisalmer to Sam dunes (42 km)", text: "Fort and havelis in the morning, camel safari at sunset and a night in a desert camp." },
      { day: 8, title: "Sam to Jodhpur (300 km, 5.5 hrs)", text: "Drive back after breakfast; evening free. Variant: continue to Bikaner instead." },
      { day: 9, title: "Jodhpur to Udaipur via Ranakpur (260 km, 6 hrs)", text: "Ranakpur Jain temple on the way, lunch near the temple." },
      { day: 10, title: "Udaipur", text: "City Palace, boat ride on Lake Pichola, Bagore ki Haveli show." },
      { day: 11, title: "Udaipur", text: "Day trip to Kumbhalgarh Fort, or a free day." },
      { day: 12, title: "Departure", text: "Drop at Udaipur airport." },
    ],
    priceFrom: null,
    prices: emptyPrices(),
    notes: [
      "Days 8 and 9 are back-to-back drives. If you prefer, we add a night at Ranakpur to split them.",
      "Desert camps run from October to March. Outside those months the camp night becomes a hotel night in Jaisalmer.",
    ],
    destinations: ["jaipur", "pushkar", "jodhpur", "jaisalmer", "udaipur", "kumbhalgarh"],
    faqs: [
      { q: "Is the desert camp night included?", a: "Yes, on day 7 at Sam sand dunes, with a camel ride, dinner, the cultural evening and breakfast. From April to September, when camps close, it becomes a hotel night in Jaisalmer." },
      { q: "Can I end the tour in Delhi instead of Udaipur?", a: "Yes. Most travellers fly Udaipur to Delhi (about 1.5 hours). We can also drive you back, which adds a day." },
      { q: "Can I shorten this to 9 or 10 days?", a: "Yes. The easiest cuts are Pushkar (1 night) and the free day in Udaipur. Dropping Jaisalmer saves 3 days but loses the desert." },
    ],
  },
  {
    slug: "rajasthan-desert-tour",
    name: "Desert Rajasthan Tour",
    nights: 6,
    days: 7,
    route: ["Jodhpur", "Jaisalmer", "Bikaner"],
    startCity: "Jodhpur",
    types: ["Desert", "Heritage"],
    image: "desert-safari",
    summary: "Three desert forts and a dune camp night at Sam.",
    metaTitle: "Rajasthan Desert Tour Package, 7 Days | RajasthanRoutes",
    metaDescription:
      "7-day Thar Desert tour with a dune camp night at Sam, Jaisalmer Fort, Mehrangarh and Junagarh. Itinerary and prices.",
    h1: "Rajasthan Desert Tour: 6 Nights / 7 Days",
    intro: [
      "Seven days in the Thar: Jodhpur's Mehrangarh, the living fort of Jaisalmer, a night on the dunes at Sam and the quieter desert city of Bikaner.",
    ],
    highlights: [
      "Bishnoi village safari outside Jodhpur",
      "Sunset camel ride and a camp night at Sam dunes",
      "Kuldhara, the abandoned village",
      "Junagarh Fort and the Karni Mata temple",
    ],
    itinerary: [
      { day: 1, title: "Arrive in Jodhpur", text: "Pickup from the airport or station. Evening at the Clock Tower market." },
      { day: 2, title: "Jodhpur", text: "Mehrangarh Fort, Jaswant Thada, Bishnoi village safari in the afternoon." },
      { day: 3, title: "Jodhpur to Jaisalmer (285 km, 5 hrs)", text: "Sunset at Vyas Chhatri." },
      { day: 4, title: "Jaisalmer and Sam dunes", text: "Jaisalmer Fort, Patwon ki Haveli, Kuldhara, then the camp at Sam dunes." },
      { day: 5, title: "Sam to Bikaner (330 km, 5.5 hrs)", text: "Drive across the desert after breakfast." },
      { day: 6, title: "Bikaner", text: "Junagarh Fort, Karni Mata Temple at Deshnoke, camel breeding farm." },
      { day: 7, title: "Departure", text: "Departure from Bikaner, or drive to Jaipur (5.5 hrs) or Delhi." },
    ],
    priceFrom: null,
    prices: emptyPrices(),
    notes: ["Best from October to March, when the camps are open and the days are mild."],
    destinations: ["jodhpur", "jaisalmer", "bikaner"],
    faqs: [
      { q: "Can I start this tour from Delhi?", a: "Yes. Take the overnight train or a 1.5-hour flight from Delhi to Jodhpur, or add a night in Jaipur and drive from there." },
      { q: "How long is the camel ride?", a: "Usually 45 minutes to an hour at sunset across the dunes. A longer ride or a jeep safari can be added." },
    ],
  },
  {
    slug: "jaipur-ranthambore-tour",
    name: "Rajasthan Wildlife & Heritage",
    nights: 5,
    days: 6,
    route: ["Delhi", "Jaipur", "Ranthambore", "Jaipur"],
    startCity: "Delhi",
    types: ["Wildlife", "Heritage", "Family"],
    image: "tiger-safari",
    summary: "Jaipur's forts plus 3 tiger safaris in Ranthambore.",
    metaTitle: "Jaipur Ranthambore Tour Package, 6 Days | RajasthanRoutes",
    metaDescription:
      "Jaipur's forts plus 3 tiger safaris in Ranthambore National Park. Safari booking, hotels and car included. Day-wise plan and prices.",
    h1: "Jaipur and Ranthambore Tour: 5 Nights / 6 Days",
    intro: [
      "Two days of forts and palaces in Jaipur, then two nights next to Ranthambore National Park for three safaris. We book the safari slots with the hotel so they match your arrival.",
    ],
    highlights: [
      "3 safaris in Ranthambore National Park",
      "Ranthambore Fort and Trinetra Ganesh Temple",
      "Amber Fort and Jaipur's old city",
    ],
    itinerary: [
      { day: 1, title: "Delhi to Jaipur (280 km, 5 hrs)", text: "Pickup in Delhi, evening in the bazaars." },
      { day: 2, title: "Jaipur", text: "Amber Fort, City Palace, Jantar Mantar, Hawa Mahal." },
      { day: 3, title: "Jaipur to Ranthambore (180 km, 3.5 hrs)", text: "Check in by lunch. Safari 1 in the afternoon." },
      { day: 4, title: "Ranthambore", text: "Safari 2 in the morning, rest at midday, safari 3 in the afternoon." },
      { day: 5, title: "Ranthambore to Jaipur", text: "Ranthambore Fort and Trinetra Ganesh Temple in the morning, then drive back to Jaipur." },
      { day: 6, title: "Departure", text: "Departure from Jaipur, or drive to Delhi." },
    ],
    priceFrom: null,
    priceNote: "Includes 3 safaris in a shared jeep.",
    prices: emptyPrices(),
    notes: [
      "Core safari zones are open from 1 October to 30 June.",
      "Safari seats are booked with your ID details, so we need names and ID numbers at booking.",
      "Want a 4th safari? Swap the fort visit on day 5 for a morning safari.",
    ],
    destinations: ["jaipur", "ranthambore"],
    faqs: [
      { q: "Are tiger sightings guaranteed?", a: "No one can guarantee a sighting. Three safaris across different zones give you a good chance, and April to June is the best season." },
      { q: "Can I book a private jeep?", a: "Yes. A full private jeep costs more than shared seats; tell us and we quote both." },
    ],
  },
  {
    slug: "udaipur-mount-abu-tour",
    name: "Udaipur & Mount Abu",
    nights: 4,
    days: 5,
    route: ["Udaipur", "Kumbhalgarh", "Ranakpur", "Udaipur", "Mount Abu"],
    startCity: "Udaipur",
    types: ["Honeymoon", "Family", "Heritage"],
    image: "udaipur",
    summary: "Lakes, Kumbhalgarh and the cool hills of Mount Abu.",
    metaTitle: "Udaipur Mount Abu Tour Package, 5 Days | RajasthanRoutes",
    metaDescription:
      "3 nights in Udaipur and 1 in Mount Abu, with Kumbhalgarh and the Dilwara temples. Family and honeymoon friendly. Itinerary and prices.",
    h1: "Udaipur and Mount Abu Tour: 4 Nights / 5 Days",
    intro: [
      "A slower trip in southern Rajasthan: three nights by the lakes in Udaipur, a day at Kumbhalgarh and Ranakpur, and a night in the hills at Mount Abu. It works in summer and the monsoon, when the desert cities are too hot.",
    ],
    highlights: [
      "Sunset boat ride on Lake Pichola",
      "Kumbhalgarh's 36 km wall and the Ranakpur temple",
      "Dilwara temples and Nakki Lake in Mount Abu",
    ],
    itinerary: [
      { day: 1, title: "Arrive in Udaipur", text: "Pickup from the airport or station. Evening boat ride on Lake Pichola." },
      { day: 2, title: "Udaipur", text: "City Palace, Jagdish Temple, Saheliyon ki Bari, Bagore ki Haveli show." },
      { day: 3, title: "Kumbhalgarh and Ranakpur", text: "Day trip to Kumbhalgarh Fort and the Ranakpur temple, back to Udaipur by evening." },
      { day: 4, title: "Udaipur to Mount Abu (165 km, 3 hrs)", text: "Dilwara temples, Nakki Lake, Sunset Point." },
      { day: 5, title: "Departure", text: "Guru Shikhar in the morning, then drop at Udaipur airport or Abu Road station." },
    ],
    priceFrom: null,
    prices: emptyPrices(),
    notes: ["Dilwara temples open to non-Jain visitors from around noon, so we plan the drive to Mount Abu in the morning."],
    addOns: [
      "Honeymoon add-on: lake-view room, candlelight dinner and a private boat ride",
      "Chittorgarh Fort day trip (add 1 night in Udaipur)",
    ],
    destinations: ["udaipur", "mount-abu", "kumbhalgarh", "chittorgarh"],
    faqs: [
      { q: "Is this tour good for a honeymoon?", a: "Yes. Ask for the honeymoon add-on: a lake-view room in Udaipur, a candlelight dinner and a private boat ride." },
      { q: "Can I do this tour in summer?", a: "Yes. Udaipur is milder than the desert cities and Mount Abu stays in the low 30s °C in May. Plan sightseeing for mornings and evenings." },
    ],
  },
  {
    slug: "jaipur-weekend-trip-from-delhi",
    name: "Jaipur Weekend from Delhi",
    nights: 2,
    days: 3,
    route: ["Delhi", "Jaipur", "Delhi"],
    startCity: "Delhi",
    types: ["Weekend", "Family", "Heritage"],
    image: "amber-fort",
    summary: "Friday to Sunday in Jaipur by private car from Delhi or Gurgaon.",
    metaTitle: "Jaipur Weekend Trip from Delhi, 3 Days | RajasthanRoutes",
    metaDescription:
      "Friday-to-Sunday Jaipur trip by private car from Delhi or Gurgaon. Amber Fort, City Palace, Chokhi Dhani dinner. Itinerary and prices.",
    h1: "Jaipur Weekend Trip from Delhi: 2 Nights / 3 Days",
    intro: [
      "Leave Delhi or Gurgaon early on Friday, have two days in Jaipur, and be home on Sunday evening.",
    ],
    highlights: ["Amber Fort and Jal Mahal", "Dinner at Chokhi Dhani village", "Johari Bazaar shopping"],
    itinerary: [
      { day: 1, title: "Friday: Delhi to Jaipur (280 km, 5 hrs)", text: "Early pickup from Delhi or Gurgaon, Jaipur by lunch. Afternoon at Hawa Mahal and the bazaars, dinner at Chokhi Dhani." },
      { day: 2, title: "Saturday: Jaipur", text: "Amber Fort, Jal Mahal, City Palace, Jantar Mantar, Johari Bazaar." },
      { day: 3, title: "Sunday: Jaipur to Delhi", text: "Nahargarh Fort or Albert Hall Museum in the morning, back in Delhi by evening." },
    ],
    priceFrom: null,
    prices: emptyPrices(),
    notes: [
      "Leaving after work on Friday? We pick up around 6 pm, you reach Jaipur near 11 pm, and Chokhi Dhani moves to Saturday evening.",
    ],
    destinations: ["jaipur"],
    faqs: [
      { q: "Can you pick us up from Gurgaon or Noida?", a: "Yes, from any address in Delhi NCR at no extra cost." },
      { q: "Can we extend to Ranthambore?", a: "Yes. Add 2 nights for safaris, or see our Jaipur and Ranthambore tour." },
    ],
  },
];

export const packageBySlug = Object.fromEntries(packages.map((p) => [p.slug, p])) as Record<
  PackageSlug,
  TourPackage
>;

export const durationLabel = (p: Pick<TourPackage, "nights" | "days">) => `${p.nights}N/${p.days}D`;
