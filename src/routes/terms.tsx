import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { breadcrumbs, seo } from "@/lib/seo";

const EMAIL = "dhrumil@vertexmediahouse.com";

export const Route = createFileRoute("/terms")({
  head: () =>
    seo({
      title: "Terms of Service | Vertex Media House",
      description:
        "Terms of Service for Vertex Media House video editing services and RaaS by Vertex, our Google Business Profile, WhatsApp and bookings service.",
      path: "/terms",
      jsonLd: [breadcrumbs(["Terms of Service", "/terms"])],
    }),
  component: Terms,
});

function Terms() {
  return (
    <LegalPage title="Terms of Service" updated="21 December 2026">
      <h2>1. About these terms</h2>
      <p>
        These terms govern your use of vertexmediahouse.com and the services of Vertex Media House
        and Vertex Tech House ("Vertex", "we", "us"), Ahmedabad, Gujarat, India, including video
        editing and RaaS by Vertex. By using the website or our services, you agree to these terms.
        A signed proposal or agreement with you takes priority over these terms where they differ.
      </p>

      <h2>2. Our services</h2>
      <p>
        We provide video editing, thumbnails and channel management, and, through RaaS by Vertex,
        Google Business Profile management, a WhatsApp AI receptionist, appointment bookings and
        reminders, a leads inbox, follow-ups and reports for local businesses. The exact scope is
        set by the plan or proposal you choose.
      </p>

      <h2>3. Authorisation to manage your accounts</h2>
      <ul>
        <li>
          You confirm that you own, or are authorised to manage, any Google Business Profile,
          WhatsApp Business number or other account you connect to our services.
        </li>
        <li>
          You authorise us to act on those accounts only for the features you enable, such as
          replying to reviews, publishing posts and updating business information.
        </li>
        <li>
          You can revoke our access at any time from your Google Account or Business Profile
          settings, or by contacting us. Some features stop working once access is revoked.
        </li>
        <li>
          You remain responsible for the content of your accounts and for following the policies of
          Google, Meta/WhatsApp and other platforms.
        </li>
      </ul>

      <h2>4. Fees and payment</h2>
      <p>
        Fees are as shown on our website or in your proposal. Monthly plans are billed in advance.
        One-time setup fees are non-refundable once setup has started. Pilot pricing may change for
        new sign-ups; we will give existing clients at least 30 days' notice of any price change.
        Prices are exclusive of applicable taxes unless stated otherwise.
      </p>

      <h2>5. Cancellation</h2>
      <p>
        You can cancel a monthly plan at any time by email. Cancellation takes effect at the end of
        the current billing period. We may suspend or end services if fees are unpaid or these terms
        are breached.
      </p>

      <h2>6. Your content</h2>
      <p>
        You keep ownership of the footage, brand assets and business information you provide. You
        give us permission to use them only to deliver our services. Final delivered work belongs to
        you once paid for. We may show work in our portfolio unless you ask us not to.
      </p>

      <h2>7. Privacy</h2>
      <p>
        Our handling of personal data, including data accessed through Google APIs, is described in
        our <a href="/privacy-policy">Privacy Policy</a>.
      </p>

      <h2>8. No guarantees</h2>
      <p>
        We work to improve your results, but we do not guarantee specific rankings, reviews, views,
        leads or bookings. Third-party platforms such as Google and WhatsApp may change or limit
        their features at any time, and we are not responsible for their outages or decisions.
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        To the extent the law allows, our total liability for any claim relating to our services is
        limited to the fees you paid us in the three months before the claim. We are not liable for
        indirect or consequential losses, such as lost profits or lost data.
      </p>

      <h2>10. Governing law</h2>
      <p>
        These terms are governed by the laws of India. Courts in Ahmedabad, Gujarat have exclusive
        jurisdiction.
      </p>

      <h2>11. Changes</h2>
      <p>We may update these terms. The "last updated" date above shows the latest version.</p>

      <h2>12. Contact</h2>
      <p>
        Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
    </LegalPage>
  );
}
