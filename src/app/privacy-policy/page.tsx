import { addressLine, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";

export const metadata = {
  ...pageMetadata({ title: "Privacy Policy | RajasthanRoutes", description: "How RajasthanRoutes collects, uses and protects your personal data.", path: "/privacy-policy/" }),
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy/">
      <p>Last updated: 30 December 2026</p>
      <h2>What we collect</h2>
      <p>When you send an enquiry we collect your name, phone or WhatsApp number, email, travel dates, number of travellers, cities of interest and anything you write in the message. When you book, we also collect the ID details needed for hotels and safari permits.</p>
      <h2>How we use it</h2>
      <ul>
        <li>To reply to your enquiry and prepare your itinerary and quote.</li>
        <li>To book hotels, safaris, cars and other services for your trip.</li>
        <li>To contact you before and during your trip.</li>
      </ul>
      <p>We do not sell your data or use it for third-party advertising.</p>
      <h2>Who we share it with</h2>
      <p>Only the hotels, drivers, guides and safari authorities needed to deliver your trip, and our email provider, which processes enquiry emails on our behalf.</p>
      <h2>How long we keep it</h2>
      <p>We keep enquiry and booking details for as long as we need them to plan and run your trip, and afterwards only where tax or accounting law requires it. You can ask us to delete the rest at any time.</p>
      <h2>Your rights</h2>
      <p>You can ask us to see, correct or delete your data at any time. Travellers from the UK and EU have rights under the GDPR; Indian residents under the Digital Personal Data Protection Act, 2023. Write to {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}.</p>
      <h2>Cookies</h2>
      <p>This site does not set advertising cookies. The map on our contact page is provided by Google, which may set its own cookies when the map loads.</p>
      <h2>Contact</h2>
      <p>{site.name}, {addressLine}.</p>
    </LegalPage>
  );
}
