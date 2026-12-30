# Before launch: fill these in

Missing details are left out of the site or worded generally, so visitors never see a gap. Fill them in below and they appear automatically.

## Business details: `src/data/site.ts`
- [ ] Phone, WhatsApp number (digits with country code), email
- [ ] Office address, city, PIN, Google Maps embed URL, office hours
- [ ] Registrations: Rajasthan Tourism (Dept. of Tourism) reg. no., Ministry of Tourism approval, IATO, GSTIN
- [ ] Deposit % and balance due date
- [ ] Year founded, number of drivers and hotels, on-trip support hours (doc says 7 am–11 pm)
- [ ] Social links, Google Business Profile reviews link
- [ ] `team`: name, role, one line and photo per person (photos go in `public/team/`)
- [ ] `reviews`: real Google/TripAdvisor reviews only. The section stays hidden while this is empty.

## Prices: `src/data/packages.ts`
- [ ] `priceFrom` and the `prices` table (3★ / 4★ / Heritage × 2 / 4 / 6 travellers) for all 6 packages
- [ ] Honeymoon add-on price (Udaipur & Mount Abu)
- [ ] Confirm "3 safaris in a shared jeep" for the Wildlife package

## Content to fill: `src/data/*.ts`
- [ ] Travel FAQs: add real 7-day prices and cancellation charges (`guides.ts`)
- [ ] `heritageHotels` in `experiences.ts`: only hotels you actually book
- [ ] Festival dates for 2027 (`festivals` in `experiences.ts`) once announced
- [ ] Desert camp inclusions: confirm with your camp partners
- [ ] About page: why you started (one honest sentence, `src/app/about-us/page.tsx`)
- [ ] Privacy Policy, Terms & Conditions and Refund Policy: add your cancellation charges and refund times, then have a lawyer review

## Facts to verify (written from general knowledge)
- [ ] Amber Fort entry fee (₹100 Indian / ₹500 foreign) in the Jaipur FAQs
- [ ] Dilwara temples open to non-Jains around 12–6 pm; Ranakpur opens around noon
- [ ] Driver tip guidance (₹300–500/day) in the Travel FAQs
- [ ] Foreigner permit rules for Tanot / Longewala
- [ ] Current flight routes to Jaisalmer and Bikaner
- [ ] All distances and drive times (`driveTimes` in `guides.ts` and the itineraries) against Google Maps

## Images
- [ ] The photos are from Wikimedia Commons (CC BY / CC BY-SA). The /image-credits/ page gives the attribution these licences require; it is linked from Terms & Conditions; keep that link while these photos are in use.
- [ ] `thar-desert.jpg`: the photographer asks to be contacted before commercial use. That isn't legally binding under CC BY-SA, but it's courteous to ask or swap the photo.
- [ ] Your own photos (drivers, cars, hotels you use, real trips) will build more trust than stock photos. Replace them over time.

## Hosting
- [ ] Set `MAIL_USER`, `MAIL_PASS`, `MAIL_TO`, `MAIL_CC` (see `src/app/api/enquiry/route.ts`). Without them, the production form returns an error and points visitors to WhatsApp.
- [ ] Set `site.url` if the final domain differs from https://www.rajasthanroutes.com
