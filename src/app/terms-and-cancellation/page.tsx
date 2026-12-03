import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
import { Placeholder } from "@/components/Placeholder";

export const metadata = pageMetadata({
  title: "Terms & Cancellation Policy | RajasthanRoutes",
  description: "Booking terms, payment schedule and cancellation policy for RajasthanRoutes private tours.",
  path: "/terms-and-cancellation/",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Cancellation Policy" path="/terms-and-cancellation/">
      <h2>Booking and payment</h2>
      <p>
        A booking is confirmed when we receive a deposit of {site.depositPercent ? `${site.depositPercent}%` : <Placeholder label="X%" />} of the tour price. The balance is due{" "}
        {site.balanceDue ?? <Placeholder label="e.g. 30 days before arrival" />}. Payment methods: <Placeholder label="bank transfer, UPI, card; any card fee" />.
      </p>
      <h2>Prices</h2>
      <p>Prices are per person on twin sharing in Indian Rupees and include GST unless stated. Hotel rates during Diwali, Christmas–New Year and the Pushkar fair carry a surcharge, which we show in your quote.</p>
      <h2>Cancellation by you</h2>
      <table>
        <thead><tr><th>Days before arrival</th><th>Cancellation charge</th></tr></thead>
        <tbody>
          <tr><td><Placeholder label="e.g. 45+ days" /></td><td><Placeholder label="e.g. deposit retained" /></td></tr>
          <tr><td><Placeholder label="e.g. 30–44 days" /></td><td><Placeholder label="%" /></td></tr>
          <tr><td><Placeholder label="e.g. 15–29 days" /></td><td><Placeholder label="%" /></td></tr>
          <tr><td><Placeholder label="e.g. under 15 days / no-show" /></td><td><Placeholder label="%" /></td></tr>
        </tbody>
      </table>
      <p>Safari permits, flights and train tickets follow the issuer&apos;s own refund rules and are usually non-refundable.</p>
      <h2>Changes</h2>
      <p>You can change dates or the route before you pay at no cost. After confirmation, we pass on any difference in hotel or transport cost.</p>
      <h2>Cancellation by us</h2>
      <p>If we must cancel a tour for reasons in our control, you receive a full refund. For events outside anyone&apos;s control (floods, strikes, government orders), we offer new dates or refund whatever suppliers refund to us.</p>
      <h2>Travel insurance</h2>
      <p>We strongly recommend travel insurance that covers cancellation and medical costs.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by Indian law, with courts in <Placeholder label="city" /> having jurisdiction.</p>
    </LegalPage>
  );
}
