import type { Experience, ExperienceSlug } from "./types";

/**
 * Hotels you actually work with, for the heritage-hotels table.
 * The table stays hidden until this has rows. Do not list hotels you don't book.
 */
export const heritageHotels: {
  city: string;
  hotel: string;
  type: "Fort" | "Palace" | "Haveli";
  priceBand: "₹" | "₹₹" | "₹₹₹" | "₹₹₹₹";
  why: string;
}[] = [];

/**
 * Festival dates for the current season. Leave `dates` null until the
 * organisers announce them; the table then shows the month only.
 */
export const festivals: { name: string; where: string; month: string; dates: string | null; note: string }[] = [
  { name: "Jaipur Literature Festival", where: "Jaipur", month: "January", dates: null, note: "Five days of talks; book Jaipur hotels early." },
  { name: "Kite Festival (Makar Sankranti)", where: "Jaipur", month: "14 January", dates: "14 January", note: "Rooftops across the old city fill with kites." },
  { name: "Bikaner Camel Festival", where: "Bikaner", month: "January", dates: null, note: "Camel races, decorated camels, folk music." },
  { name: "Nagaur Fair", where: "Nagaur", month: "January–February", dates: null, note: "One of India's largest cattle and camel fairs." },
  { name: "Jaisalmer Desert Festival", where: "Jaisalmer", month: "February", dates: null, note: "Three days at the fort and the Sam dunes." },
  { name: "Holi", where: "All cities", month: "March", dates: null, note: "Hotels in Jaipur and Udaipur host private celebrations." },
  { name: "Gangaur and Mewar Festival", where: "Jaipur, Udaipur", month: "March–April", dates: null, note: "Processions in Jaipur; boats and fireworks on Lake Pichola." },
  { name: "Teej", where: "Jaipur", month: "July–August", dates: null, note: "Monsoon festival with a procession from the City Palace." },
  { name: "Marwar Festival", where: "Jodhpur", month: "October", dates: null, note: "Folk music and dance at Mehrangarh and Umaid Bhawan." },
  { name: "Rajasthan International Folk Festival (RIFF)", where: "Jodhpur", month: "October", dates: null, note: "Night concerts inside Mehrangarh Fort." },
  { name: "Diwali", where: "All cities", month: "October–November", dates: null, note: "Lit-up bazaars; hotel rates peak that week." },
  { name: "Pushkar Camel Fair", where: "Pushkar", month: "October–November (Kartik)", dates: null, note: "Livestock trading, then bathing at the full moon." },
  { name: "Kumbhalgarh Festival", where: "Kumbhalgarh", month: "December", dates: null, note: "Music and dance against the fort walls." },
];

export const experiences: Experience[] = [
  {
    slug: "desert-safari-jaisalmer",
    name: "Desert Safari & Camps",
    navLabel: "Desert Safari & Camps",
    summary: "Camel rides at Sam dunes, a cultural evening and a night under canvas.",
    image: "desert-safari",
    metaTitle: "Jaisalmer Desert Safari & Camp Packages | RajasthanRoutes",
    metaDescription:
      "Camel and jeep safari at Sam sand dunes, sunset, folk music and a night in a Swiss tent camp. Prices, what's included and the best months.",
    h1: "Jaisalmer Desert Safari and Camp Stay",
    blocks: [
      { type: "p", text: "A typical desert night starts around 3 pm with the drive from [Jaisalmer](/destinations/jaisalmer/) to Sam, 42 km west. You ride camels or a 4x4 over the dunes for sunset, then return to camp for Kalbelia dance, Manganiyar music and a Rajasthani dinner. Next morning you drive back after breakfast." },
      { type: "h2", text: "Sam or Khuri?" },
      { type: "p", text: "Sam has the larger dunes and more camps; it gets busy in December. Khuri, 45 km south-west of Jaisalmer, is quieter with smaller camps. If it is your first time, pick Sam. If you want a quiet night and darker skies for stars, pick Khuri." },
      { type: "h2", text: "Types of camps" },
      { type: "ul", items: [
        "**Swiss tents** with attached bathrooms: the most common choice.",
        "**Luxury tents** with private sit-outs, larger beds and better bathrooms.",
        "**Non-AC basic camps**: simpler tents, shared or basic bathrooms.",
        "**Open-sky dune sleeping** on request, with a cot and quilts on the sand.",
      ] },
      { type: "h2", text: "What's included" },
      { type: "ul", items: [
        "Return transfer from Jaisalmer to the camp",
        "Camel ride at sunset (about 45 minutes to an hour)",
        "Jeep safari over the dunes, where listed",
        "Folk music and Kalbelia dance in the evening",
        "Dinner and breakfast at the camp",
      ] },
      { type: "note", text: "Exact inclusions depend on the camp you choose. We list them in your quote." },
      { type: "h2", text: "Best season" },
      { type: "p", text: "October to March. Most camps close from mid-April to August because of the heat. December and January nights get cold, close to freezing, so bring a warm jacket. See [the best time to visit Rajasthan](/plan-your-trip/best-time-to-visit-rajasthan/)." },
      { type: "cta", title: "Add a desert night to any tour", text: "The camp night is included in these tours, and can be added to any package that passes through Jodhpur or Jaisalmer.", packages: ["rajasthan-desert-tour", "royal-rajasthan-tour"] },
    ],
    packages: ["rajasthan-desert-tour", "royal-rajasthan-tour"],
    destinations: ["jaisalmer", "jodhpur", "bikaner"],
    faqs: [
      { q: "Is the desert safari safe for children and older travellers?", a: "Yes. Camel rides are slow and led on foot by the camel handler. Anyone who can't ride can take the jeep or watch the sunset from the dunes." },
      { q: "Camel or jeep safari: which is better?", a: "The camel ride is slower and quieter, and better for the sunset. The jeep is faster and covers more dunes. Many travellers do both." },
      { q: "Do camps have electricity and hot water?", a: "Swiss and luxury tents have electricity, attached bathrooms and hot water. Basic camps may have shared facilities." },
    ],
  },
  {
    slug: "ranthambore-tiger-safari",
    name: "Tiger Safari in Ranthambore",
    navLabel: "Tiger Safari",
    summary: "Jeep and canter safaris in one of India's best tiger parks.",
    image: "tiger-safari",
    metaTitle: "Ranthambore Tiger Safari Booking & Tour | RajasthanRoutes",
    metaDescription:
      "Jeep and canter safari booking in Ranthambore, zone guide, timings and a 2-night package from Jaipur or Delhi.",
    h1: "Ranthambore Tiger Safari",
    blocks: [
      { type: "p", text: "You can book a [Ranthambore](/destinations/ranthambore/) safari yourself on the Rajasthan Forest Department website, but seats in jeeps for the popular zones sell out weeks ahead. We book the safari, hotel and transfers together so the safari slots match your arrival." },
      { type: "h2", text: "Jeep vs canter" },
      { type: "table", head: ["", "Jeep (Gypsy)", "Canter"], rows: [
        ["Seats", "6", "About 20"],
        ["Best for", "Photography, small groups", "Families, larger groups, budget"],
        ["Availability", "Sells out weeks ahead", "Easier at short notice"],
        ["Ride", "Lower and faster, reaches narrow tracks", "Higher view, slower, sticks to wider tracks"],
      ] },
      { type: "h2", text: "Safari zones" },
      { type: "p", text: "The park is divided into 10 zones. Zones 1 to 5 cover the core, around the lakes and the fort, and have had the most consistent tiger sightings. Zones 6 to 10 are larger and quieter, with more open grassland. Each safari is assigned one zone at booking, and you stay in it for the drive. Tiger territories change, so booking 3 or 4 safaris across different zones gives you the best chance." },
      { type: "h2", text: "Timings" },
      { type: "p", text: "There are two safaris a day, one at sunrise and one in the afternoon, each about 3 to 3.5 hours long. Start times move with the season: earlier in summer, later in winter." },
      { type: "h2", text: "What to carry" },
      { type: "ul", items: [
        "The same ID you used for booking; it is checked at the gate",
        "Neutral clothes: khaki, olive or brown",
        "A warm jacket, cap and gloves for winter mornings",
        "Sunscreen, a scarf for dust and water in summer",
        "Binoculars and a zoom lens if you have them",
      ] },
      { type: "h2", text: "Best months" },
      { type: "p", text: "April to June for sightings near water, though afternoons pass 40 °C. October to February for comfortable weather. The core zones close from 1 July to 30 September." },
      { type: "cta", title: "Safaris, hotel and car in one booking", text: "Three safaris, two nights next to the park and Jaipur's forts.", packages: ["jaipur-ranthambore-tour"] },
    ],
    packages: ["jaipur-ranthambore-tour", "golden-triangle-udaipur-tour"],
    destinations: ["ranthambore", "jaipur"],
    faqs: [
      { q: "How far ahead should I book a Ranthambore safari?", a: "Jeep seats for zones 1 to 5 open for booking months ahead and the peak months fill quickly. Book as soon as your dates are fixed; canter seats are easier at short notice." },
      { q: "Can children go on a safari?", a: "Yes. Children need a ticket and the same ID details as adults. A canter suits younger children better than a jeep on long drives." },
    ],
  },
  {
    slug: "heritage-hotels-rajasthan",
    name: "Heritage Hotel Stays",
    navLabel: "Heritage Hotels",
    summary: "Sleep in a fort, palace or haveli for a night or two.",
    image: "heritage-hotels",
    metaTitle: "Heritage Hotels in Rajasthan | RajasthanRoutes",
    metaDescription:
      "Stay in a fort, palace or haveli on your Rajasthan tour. Our picks by city and budget, and how to add a heritage stay to any package.",
    h1: "Heritage Hotel Stays in Rajasthan",
    blocks: [
      { type: "p", text: "Rajasthan has hundreds of forts and havelis turned into hotels, from 10-room family-run havelis to full palace hotels. A heritage stay costs more than a standard 4-star, but one or two nights of it changes how a trip feels." },
      { type: "h2", text: "Fort, palace or haveli?" },
      { type: "ul", items: [
        "**Haveli**: a merchant's or noble's townhouse around a courtyard, usually in the old city. Small, family-run, walking distance to the bazaars. Good in [Jaipur](/destinations/jaipur/), [Jodhpur](/destinations/jodhpur/) and [Jaisalmer](/destinations/jaisalmer/).",
        "**Fort**: a hilltop or village fort with thick walls and views. Often outside town, so plan for a drive, but quiet at night.",
        "**Palace**: the full royal experience, with large rooms, gardens and service to match. The famous ones in [Udaipur](/destinations/udaipur/) and Jodhpur book out months ahead.",
      ] },
      { type: "h2", text: "What to expect" },
      { type: "ul", items: [
        "Rooms vary in size and shape, even within one hotel. Ask for a photo of the exact room category.",
        "Old buildings mean stairs; not every heritage hotel has a lift.",
        "Wi-Fi and water pressure can be weaker than in a modern hotel.",
        "Dinner in the courtyard or on the rooftop is often the highlight.",
      ] },
      { type: "h2", text: "How to add a heritage stay" },
      { type: "p", text: "Every package has a Heritage / Luxury price row. You can also mix: standard hotels for most nights and one or two heritage nights where they matter most. Tell us on the [enquiry form](/contact-us/#enquiry)." },
      { type: "cta", title: "Tours that suit a heritage upgrade", text: "", packages: ["royal-rajasthan-tour", "golden-triangle-udaipur-tour"] },
    ],
    packages: ["royal-rajasthan-tour", "golden-triangle-udaipur-tour"],
    destinations: ["udaipur", "jodhpur", "jaipur"],
    faqs: [
      { q: "Are heritage hotels suitable for older travellers?", a: "Many are, but check for lifts and stairs. We note access for each hotel in your quote and can request ground-floor rooms." },
      { q: "How much more does a heritage stay cost?", a: "It depends on the hotel: some havelis cost the same as a 4-star, while the best palace hotels cost several times more. We quote both so you can compare." },
    ],
  },
  {
    slug: "rajasthan-fairs-festivals",
    name: "Fairs & Festivals",
    navLabel: "Fairs & Festivals",
    summary: "Camel fairs, desert festivals and kite days, month by month.",
    image: "festivals",
    metaTitle: "Rajasthan Fairs & Festivals 2027 Calendar | RajasthanRoutes",
    metaDescription:
      "Pushkar Camel Fair, Jaisalmer Desert Festival, Jaipur Literature Festival, Gangaur and Teej. Dates and tour packages built around each.",
    h1: "Rajasthan Fairs and Festivals Calendar",
    blocks: [
      { type: "p", text: "Festivals are the busiest weeks of the year in Rajasthan: hotels fill and rates rise, so book 3 to 4 months ahead. The table below lists the main fairs and festivals by month. Exact dates follow the Hindu lunar calendar and are announced by Rajasthan Tourism each year." },
      { type: "h2", text: "Festival calendar" },
      // The festival table is rendered from `festivals` above, after this block.
    ],
    packages: ["royal-rajasthan-tour", "rajasthan-desert-tour"],
    destinations: ["pushkar", "jaisalmer", "bikaner"],
    faqs: [
      { q: "When should I book for the Pushkar Camel Fair?", a: "3 to 4 months ahead. Fair-week hotels and camps in Pushkar fill early, and prices are several times higher than usual." },
      { q: "Is Holi safe for foreign travellers?", a: "Yes, with some care. Many hotels host private Holi celebrations, which are calmer than street celebrations. Wear old clothes and protect your eyes and phone." },
    ],
  },
  {
    slug: "rajasthani-food",
    name: "Food of Rajasthan",
    navLabel: "Food of Rajasthan",
    summary: "Dal baati churma, laal maas and ker sangri, city by city.",
    image: "food",
    metaTitle: "Rajasthani Food: Dishes & Where to Eat | RajasthanRoutes",
    metaDescription:
      "Dal baati churma, laal maas, ker sangri, pyaaz kachori and ghewar. What to eat in each Rajasthan city and where.",
    h1: "Rajasthani Food: What to Eat on Your Trip",
    blocks: [
      { type: "p", text: "Desert cooking uses little water and lots of ghee, dried beans and berries, and millet. That is why dishes like ker sangri and bajre ki roti exist: they keep for days and need no fresh vegetables." },
      { type: "h2", text: "What to eat in each city" },
      { type: "ul", items: [
        "**[Jaipur](/destinations/jaipur/)**: pyaaz kachori, ghewar, lassi at Lassiwala on MI Road.",
        "**[Jodhpur](/destinations/jodhpur/)**: mirchi vada, mawa kachori, makhaniya lassi.",
        "**[Bikaner](/destinations/bikaner/)**: bhujia and rasgulla from the old city shops.",
        "**[Udaipur](/destinations/udaipur/)**: dal baati churma, rooftop dinners by the lake.",
        "**[Jaisalmer](/destinations/jaisalmer/)**: ker sangri and bajre ki roti at the desert camp.",
        "**Laal maas**: the Rajput mutton curry with red chillies, available in most cities.",
      ] },
      { type: "h2", text: "Dishes to know" },
      { type: "table", head: ["Dish", "What it is"], rows: [
        ["Dal baati churma", "Baked wheat balls with lentils and a sweet crumbled wheat-and-ghee churma"],
        ["Ker sangri", "Dried desert berries and beans cooked with spices"],
        ["Gatte ki sabzi", "Gram-flour dumplings in a yoghurt curry"],
        ["Laal maas", "Mutton in a fiery red chilli gravy"],
        ["Pyaaz kachori", "Fried pastry filled with spiced onion"],
        ["Ghewar", "Disc-shaped sweet soaked in syrup, made around Teej"],
      ] },
      { type: "h2", text: "Eating safely" },
      { type: "p", text: "Busy stalls with high turnover are usually the safest. Drink sealed bottled or filtered water, and go easy on chilli for the first few days. Vegetarian food is easy to find everywhere; [Pushkar](/destinations/pushkar/) is fully vegetarian." },
      { type: "note", text: "Ask for a cooking class or a food walk in Jaipur or Udaipur and we add it to your plan." },
      { type: "cta", title: "Tours through the best food cities", text: "", packages: ["royal-rajasthan-tour", "jaipur-weekend-trip-from-delhi"] },
    ],
    packages: ["royal-rajasthan-tour", "jaipur-weekend-trip-from-delhi"],
    destinations: ["jaipur", "jodhpur", "bikaner"],
    faqs: [
      { q: "Is Rajasthani food very spicy?", a: "Some dishes are, especially laal maas. Most restaurants will make dishes milder on request." },
      { q: "Is it easy to eat vegetarian in Rajasthan?", a: "Very. Much of Rajasthani cooking is vegetarian, and several towns, including Pushkar, are entirely vegetarian." },
    ],
  },
];

export const experienceBySlug = Object.fromEntries(experiences.map((e) => [e.slug, e])) as Record<
  ExperienceSlug,
  Experience
>;
