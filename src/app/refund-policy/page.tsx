import Link from "next/link";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";

export const metadata = pageMetadata({
  title: "Refund Policy | RajasthanRoutes",
  description: "Cancellation charges and how refunds work for RajasthanRoutes private tours.",
  path: "/refund-policy/",
});

export default function RefundPolicyPage() {
  return (
    <LegalPage title="Refund Policy" path="/refund-policy/">
      <h2>Cancellation by you</h2>
      <p>The cancellation charge depends on how close to arrival you cancel and what the hotels and other suppliers have already charged for your trip. We refund what you have paid, less this charge.</p>
      <p>The charges that apply to your trip are set out in your written quote. Please read them before you pay, and ask us if anything is unclear.</p>
      <h2>Permits, flights and trains</h2>
      <p>Safari permits, flights and train tickets follow the issuer&apos;s own refund rules and are usually non-refundable.</p>
      <h2>Cancellation by us</h2>
      <p>If we must cancel a tour for reasons in our control, you receive a full refund. For events outside anyone&apos;s control (floods, strikes, government orders), we offer new dates or refund whatever suppliers refund to us.</p>
      <h2>How to cancel</h2>
      <p>
        Write to {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>} with your name and travel dates.
      </p>
      <h2>When you get your refund</h2>
      <p>When you cancel, we confirm in writing the amount you will get back, how it will be paid and when to expect it.</p>
      <p>See also our <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>.</p>
    </LegalPage>
  );
}
