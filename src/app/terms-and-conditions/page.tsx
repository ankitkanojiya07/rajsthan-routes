import Link from "next/link";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";

export const metadata = pageMetadata({
  title: "Terms & Conditions | RajasthanRoutes",
  description: "Booking terms, payment schedule and conditions for RajasthanRoutes private tours.",
  path: "/terms-and-conditions/",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" path="/terms-and-conditions/">
      <h2>Booking and payment</h2>
      <p>
        A booking is confirmed when we receive {site.depositPercent ? `a deposit of ${site.depositPercent}% of the tour price` : "your deposit"}. {site.balanceDue && `The balance is due ${site.balanceDue}. `}
        Your written quote shows the deposit, the balance, when each is due and how you can pay.
      </p>
      <h2>Prices</h2>
      <p>Prices are per person on twin sharing in Indian Rupees and include GST unless stated. Hotel rates during Diwali, Christmas–New Year and the Pushkar fair carry a surcharge, which we show in your quote.</p>
      <h2>Changes</h2>
      <p>You can change dates or the route before you pay at no cost. After confirmation, we pass on any difference in hotel or transport cost.</p>
      <h2>Cancellations and refunds</h2>
      <p>Cancellation charges and refunds are set out in our <Link href="/refund-policy/">Refund Policy</Link>, which forms part of these terms.</p>
      <h2>Travel insurance</h2>
      <p>We strongly recommend travel insurance that covers cancellation and medical costs.</p>
      <h2>Your data</h2>
      <p>Our <Link href="/privacy-policy/">Privacy Policy</Link> explains how we handle your personal details.</p>
      <h2>Photographs</h2>
      <p>Photographs on this site belong to their photographers and are used under licence. See the <Link href="/image-credits/">photo credits</Link>.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by Indian law, with courts in Rajasthan having jurisdiction.</p>
    </LegalPage>
  );
}
