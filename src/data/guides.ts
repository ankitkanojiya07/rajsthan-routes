import type { Guide, GuideSlug } from "./types";

/**
 * Approximate road distances and drive times. Verify against Google Maps
 * before launch; actual times depend on traffic and stops.
 */
export const driveTimes: [from: string, to: string, km: number, hours: string][] = [
  ["Delhi", "Jaipur", 280, "5"],
  ["Delhi", "Agra", 230, "3.5"],
  ["Agra", "Jaipur", 240, "4.5"],
  ["Jaipur", "Ranthambore", 180, "3.5"],
  ["Jaipur", "Pushkar", 145, "3"],
  ["Jaipur", "Jodhpur", 340, "5.5"],
  ["Jaipur", "Bikaner", 330, "5.5"],
  ["Jaipur", "Udaipur", 400, "6"],
  ["Pushkar", "Jodhpur", 190, "3.5"],
  ["Jodhpur", "Jaisalmer", 285, "5"],
  ["Jodhpur", "Udaipur (via Ranakpur)", 260, "6"],
  ["Jaisalmer", "Bikaner", 330, "5.5"],
  ["Udaipur", "Kumbhalgarh", 85, "2"],
  ["Udaipur", "Chittorgarh", 115, "2"],
  ["Udaipur", "Mount Abu", 165, "3"],
];

export const guides: Guide[] = [
  {
    slug: "best-time-to-visit-rajasthan",
    name: "Best Time to Visit",
    summary: "Weather, crowds and prices for every month.",
    image: "thar-desert",
    metaTitle: "Best Time to Visit Rajasthan: By Month | RajasthanRoutes",
    metaDescription:
      "Weather, crowds and hotel prices for every month in Rajasthan. When to see the desert, Ranthambore tigers, Udaipur in monsoon and the Pushkar fair.",
    h1: "Best Time to Visit Rajasthan",
    blocks: [
      { type: "p", text: "October to March is the best time for most of Rajasthan. Days are dry and warm and nights in the desert drop close to freezing in December and January. Hotel prices peak from mid-December to early January." },
      { type: "p", text: "That doesn't make the rest of the year a write-off. Summer is the best season for tigers in [Ranthambore](/destinations/ranthambore/), and the monsoon is the prettiest time in [Udaipur](/destinations/udaipur/) and [Mount Abu](/destinations/mount-abu/)." },
      { type: "h2", text: "Rajasthan month by month" },
      { type: "table", head: ["Months", "Weather", "Good for", "Watch out for"], rows: [
        ["October–November", "Warm days, cool nights", "Pushkar fair, Diwali, all cities", "Diwali-week hotel rates"],
        ["December–February", "Cool days (20–25 °C), cold desert nights", "Desert camps, sightseeing, festivals", "Peak prices; fog on Delhi roads in the mornings"],
        ["March", "Warming up (30 °C+)", "Holi, last good month for the desert", "Camps start closing"],
        ["April–June", "Very hot, 40 °C+", "Tiger sightings in Ranthambore, Mount Abu, low prices", "Midday heat; sightsee early"],
        ["July–September", "Monsoon, green hills", "Udaipur, Mount Abu, Kumbhalgarh", "Ranthambore core zones closed"],
      ] },
      { type: "h2", text: "Winter (October to March)" },
      { type: "p", text: "Peak season for good reason: clear skies, comfortable sightseeing and the desert camps are open. Book Christmas and New Year trips 3 to 4 months ahead. Pack layers: a desert camp night in January can be colder than Delhi." },
      { type: "cta", title: "Best for winter", text: "Long routes with a desert night.", packages: ["royal-rajasthan-tour", "rajasthan-desert-tour"] },
      { type: "h2", text: "Summer (April to June)" },
      { type: "p", text: "Hot, often above 40 °C in Jaisalmer and Jodhpur, but hotel rates drop and the parks are quiet. Sightsee from 7 am to 11 am and after 4 pm. Stick to Ranthambore, Udaipur and Mount Abu, and skip the desert camps." },
      { type: "cta", title: "Best for summer", text: "Hills, lakes and tigers.", packages: ["udaipur-mount-abu-tour", "jaipur-ranthambore-tour"] },
      { type: "h2", text: "Monsoon (July to September)" },
      { type: "p", text: "Rain comes in bursts rather than all day. The Aravalli hills around Udaipur, [Kumbhalgarh](/destinations/kumbhalgarh/) and Mount Abu turn green, and rates are at their lowest. Ranthambore's core zones close from 1 July to 30 September." },
      { type: "cta", title: "Best for the monsoon", text: "", packages: ["udaipur-mount-abu-tour"] },
    ],
    packages: ["royal-rajasthan-tour", "udaipur-mount-abu-tour", "jaipur-ranthambore-tour"],
    faqs: [
      { q: "Which is the cheapest month to visit Rajasthan?", a: "May, June and the monsoon months of July and August have the lowest hotel rates of the year, well below winter prices. Udaipur and Mount Abu are the most comfortable then." },
      { q: "Is December too cold for Rajasthan?", a: "No. Days are 20–25 °C and sunny. Nights in the desert drop to 3–8 °C, so pack a warm jacket for the evenings and camp nights." },
      { q: "When is it too hot to visit the desert?", a: "From mid-April to August most desert camps close, and Jaisalmer regularly passes 45 °C in May and June." },
    ],
  },
  {
    slug: "how-to-reach-rajasthan",
    name: "How to Reach",
    summary: "Airports, train routes and drive times.",
    image: "rajasthan-road",
    metaTitle: "How to Reach Rajasthan: Air, Train, Road | RajasthanRoutes",
    metaDescription:
      "Airports, train routes and drive times to Jaipur, Udaipur, Jodhpur and Jaisalmer from Delhi, Mumbai and other cities.",
    h1: "How to Reach Rajasthan",
    blocks: [
      { type: "h2", text: "By air" },
      { type: "p", text: "[Jaipur](/destinations/jaipur/) has the most flights, including some international ones from the Gulf. [Udaipur](/destinations/udaipur/) and [Jodhpur](/destinations/jodhpur/) have direct flights from Delhi, Mumbai and Bengaluru. Jaisalmer has seasonal flights and Bikaner has limited service; check both for your dates." },
      { type: "p", text: "Flying in from abroad? Land in Delhi and start with our Delhi pickup, or connect to Jaipur or Udaipur. A one-way trip (fly into Delhi, out of Udaipur) saves a long drive back." },
      { type: "h2", text: "By train" },
      { type: "p", text: "Fast trains run from Delhi to Jaipur, Ajmer (for [Pushkar](/destinations/pushkar/)), Jodhpur and Udaipur. Overnight trains reach Jaisalmer and Bikaner. Sawai Madhopur, for [Ranthambore](/destinations/ranthambore/), is on the main Delhi–Mumbai line. Book on the IRCTC website or app; popular trains fill 2 to 3 weeks ahead." },
      { type: "h2", text: "By road" },
      { type: "p", text: "The Delhi–Jaipur drive takes about 5 hours. Most of our tours start with a pickup from Delhi airport or your hotel, and the same driver stays with you to the end of the trip." },
      { type: "h2", text: "Drive times between cities" },
      // The drive-time table is rendered from `driveTimes` after this block.
    ],
    packages: ["golden-triangle-udaipur-tour", "jaipur-weekend-trip-from-delhi", "royal-rajasthan-tour"],
    faqs: [
      { q: "Which airport should I fly into for a Rajasthan tour?", a: "Delhi for the Golden Triangle and most loops, Jaipur for eastern Rajasthan, and Udaipur for the lakes and southern forts. Flying into one and out of another saves a day of driving." },
      { q: "Is it better to travel Rajasthan by train or by car?", a: "A private car is more flexible: you stop where you like and see villages and forts on the way. Trains are cheaper and good for single long legs, like Delhi to Jaisalmer overnight." },
    ],
  },
  {
    slug: "rajasthan-travel-faqs",
    name: "Rajasthan Travel FAQs",
    summary: "Costs, safety, dress, tipping and permits.",
    image: "amber-fort",
    metaTitle: "Rajasthan Travel FAQs: Cost & Safety | RajasthanRoutes",
    metaDescription:
      "How much a Rajasthan trip costs, what to wear, tipping, safety, photography rules and more. Answers from our local team.",
    h1: "Rajasthan Travel FAQs",
    blocks: [
      { type: "p", text: "The questions we get most often, answered by our local team. If yours isn't here, [send it to us](/contact-us/#enquiry) and we reply within 24 hours." },
    ],
    packages: ["royal-rajasthan-tour", "golden-triangle-udaipur-tour"],
    faqs: [
      { q: "How much does a 7-day Rajasthan trip cost?", a: "It depends mostly on hotel category, group size and season; heritage hotels and peak dates cost more. Pick a route from our [packages](/tour-packages/) and [send us your dates](/contact-us/), and we reply with a price within 24 hours." },
      { q: "What should I wear?", a: "Light cotton in the day, a warm jacket for winter evenings. Cover shoulders and knees in temples and remove shoes before entering. Comfortable walking shoes matter: forts mean ramps and steps." },
      { q: "Do I need a guide at every fort?", a: "Not required, but a licensed guide at Amber, Mehrangarh and Chittorgarh helps the history make sense. We can book government-licensed guides." },
      { q: "How much should I tip the driver?", a: "Tipping is optional. A common range is ₹300–₹500 per day for the driver, given at the end of the trip, and ₹100–₹200 for a local guide per half day." },
      { q: "Is tap water safe?", a: "Drink sealed bottled or filtered water. Your driver keeps bottled water in the car." },
      { q: "Is Rajasthan safe for solo women travellers?", a: "Women travel Rajasthan solo all year. A private car with one vetted driver for the whole trip, hotels inside the main tourist areas and a trip manager on WhatsApp keep the logistics simple. Dress conservatively in old-city areas and avoid empty lanes late at night, as you would anywhere." },
      { q: "Can I pay in instalments?", a: "Yes. You pay a deposit to confirm and the balance later. Your quote shows both amounts and when they are due." },
      { q: "What is your cancellation policy?", a: "The charge depends on how close to arrival you cancel, and your quote sets it out before you pay. Read the full [refund policy](/refund-policy/)." },
      { q: "Do foreigners need a permit anywhere?", a: "Areas close to the Pakistan border beyond Jaisalmer, such as Tanot and Longewala, have restrictions for foreign nationals. Tourist sites on our routes do not need permits." },
      { q: "Can I use cards and UPI?", a: "Cards work in hotels and larger shops. UPI is accepted almost everywhere for Indian travellers. Carry some cash for small stalls, tips and village visits." },
      { q: "Are there photography restrictions?", a: "Photography is not allowed inside the Dilwara temples or the Brahma Temple in Pushkar. Many forts charge a camera fee. Always ask before photographing people." },
    ],
  },
];

export const guideBySlug = Object.fromEntries(guides.map((g) => [g.slug, g])) as Record<GuideSlug, Guide>;
