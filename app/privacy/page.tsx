import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy" };

// Draft for the client's review. Have it checked by a legal adviser
// before launch.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="December 2026">
      <p>
        This policy explains how {site.name} (&quot;TAGCO&quot;, &quot;we&quot;) collects and uses personal data through this website, in line with the Personal Data
        Protection Law of the Kingdom of Saudi Arabia (PDPL).
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Details you send through the contact form: name, company, email, phone number and your message.</li>
        <li>Messages you send us by email or WhatsApp.</li>
        <li>Basic technical data, such as browser type and pages visited, collected by our hosting provider to keep the site secure and working.</li>
        <li>When you send the contact form, Google reCAPTCHA checks that the submission comes from a person rather than a bot. Google&apos;s privacy policy applies to that check.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To reply to your enquiry and prepare quotes or proposals.</li>
        <li>To manage our business relationship with you if we work together.</li>
        <li>To keep the website secure and fix problems.</li>
      </ul>
      <p>We do not sell your personal data or use it for advertising.</p>

      <h2>Who we share it with</h2>
      <p>
        We share data only with service providers that help us run the website and handle email, such as our hosting, form and email providers. Some of these providers may
        store data outside Saudi Arabia; where they do, we rely on the safeguards the PDPL requires.
      </p>

      <h2>How long we keep it</h2>
      <p>We keep enquiry details for as long as needed to respond and follow up, and for no longer than required by law.</p>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete the personal data we hold about you, or withdraw your consent, by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Contact</h2>
      <p>
        {site.name}, {site.address.line1}, {site.address.line2}, {site.address.country}. Email: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
