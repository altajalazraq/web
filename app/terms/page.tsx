import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";
import { EmailLink } from "@/components/Email";

export const metadata: Metadata = { title: "Terms and conditions" };

// Draft for the client's review. Have it checked by a legal adviser
// before launch.
export default function TermsPage() {
  return (
    <LegalPage title="Terms and conditions" updated="December 2026">
      <p>
        These terms apply to your use of {site.url.replace("https://", "")}, operated by {site.name} (CR {site.cr}). By using the website you agree to them.
      </p>

      <h2>Information on this website</h2>
      <p>
        Content on this website is for general information about our company and services. It is not an offer or a binding quotation. Any project is governed only by a
        signed contract between you and TAGCO.
      </p>

      <h2>Project information and images</h2>
      <p>
        Project descriptions, figures and images are shown to illustrate our work. Some images may be illustrative. Client names and logos are shown with permission
        and remain the property of their owners.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The TAGCO name, logo, text and design of this website belong to {site.name} unless stated otherwise. You may not copy or reuse them without written permission.
      </p>

      <h2>Links to other websites</h2>
      <p>We are not responsible for the content of websites we link to, including WhatsApp, Google Maps and social media platforms.</p>

      <h2>Liability</h2>
      <p>
        We work to keep this website accurate and available, but we do not guarantee that it is free of errors or interruptions. To the extent allowed by law, TAGCO is not
        liable for losses arising from use of the website.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the Kingdom of Saudi Arabia, and disputes fall under the jurisdiction of the competent courts in Riyadh.</p>

      <h2>Changes</h2>
      <p>We may update these terms from time to time. The date at the top shows when they were last changed.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <EmailLink />.
      </p>
    </LegalPage>
  );
}
