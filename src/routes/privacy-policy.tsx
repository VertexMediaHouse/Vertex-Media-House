import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { breadcrumbs, seo } from "@/lib/seo";

const EMAIL = "dhrumil@vertexmediahouse.com";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    seo({
      title: "Privacy Policy | Vertex Media House",
      description:
        "How Vertex Media House and Vertex Tech House collect, use, store and protect personal data, including Google Business Profile data accessed through Google APIs.",
      path: "/privacy-policy",
      jsonLd: [breadcrumbs(["Privacy Policy", "/privacy-policy"])],
    }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated="21 December 2026">
      <h2>1. Who we are</h2>
      <p>
        This website and the RaaS by Vertex service are operated by Vertex Media House and its
        sister studio Vertex Tech House ("Vertex", "we", "us"), based in Ahmedabad, Gujarat, India.
        For any privacy question, write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
      <p>
        This policy explains what personal data we collect, why we collect it, how long we keep it,
        and the choices you have. It applies to this website, our video editing services, and RaaS
        by Vertex, our service for local businesses.
      </p>

      <h2>2. Data we collect</h2>
      <ul>
        <li>
          <b>Contact details:</b> name, business name, email address, phone or WhatsApp number, and
          anything you send us through forms, email, WhatsApp or a booked call.
        </li>
        <li>
          <b>Google Business Profile data:</b> when a business owner signs in with Google and grants
          us access, we access, through Google APIs, the data of the Business Profiles they
          authorise: business information (name, address, hours, phone, categories, description),
          reviews and our replies to them, posts and offers, and performance insights (views,
          searches, calls, direction requests). We only access this data with the owner's explicit
          consent.
        </li>
        <li>
          <b>WhatsApp messages:</b> messages exchanged between a business and its customers on the
          business's WhatsApp Business number, when the business enables our WhatsApp receptionist.
        </li>
        <li>
          <b>Booking data:</b> appointment details such as the customer's name, phone number, chosen
          date and time, and reminders and follow-ups sent.
        </li>
        <li>
          <b>Website usage data:</b> standard analytics (pages viewed, device and browser type,
          approximate location) collected through Google Analytics and Google Tag Manager.
        </li>
      </ul>

      <h2>3. Why we use it</h2>
      <ul>
        <li>To provide the services a client has asked for and the features they have enabled.</li>
        <li>
          To reply to reviews, publish posts, update business information and prepare reports on a
          client's Google Business Profile, on their instruction.
        </li>
        <li>
          To answer WhatsApp enquiries, manage bookings and send reminders and follow-ups on a
          client's behalf.
        </li>
        <li>To communicate with you about your account, invoices and support.</li>
        <li>To understand how our website is used and improve it.</li>
        <li>To meet legal, tax and accounting obligations.</li>
      </ul>

      <h2>4. How we use Google user data</h2>
      <p>
        Google user data, including Google Business Profile data, is used only to provide and
        improve the user-facing features the business owner has enabled in RaaS by Vertex. We do not
        sell Google user data. We do not use it for advertising, including personalised, retargeted
        or interest-based ads. We do not transfer it to third parties except as needed to provide
        those features, to comply with the law, or as part of a merger or acquisition with notice to
        the user. We do not use it to build or train general AI or machine learning models. Our
        staff do not read this data unless the owner asks us to (for example, for support), it is
        needed for security, or the law requires it.
      </p>

      <h2>5. Compliance with Google API Services User Data Policy</h2>
      <p>
        Vertex's use and transfer of information received from Google APIs to any other app will
        adhere to the{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>

      <h2>6. Sharing</h2>
      <p>
        We do not sell personal data. We share it only with service providers who help us run our
        services (for example hosting, WhatsApp Business messaging, scheduling and email), under
        contracts that require them to protect it, or when the law requires us to.
      </p>

      <h2>7. Where data is stored</h2>
      <p>
        We store client and service data in India. Some service providers we rely on (such as Google
        and Meta/WhatsApp) may process data on their own infrastructure under their own privacy
        terms.
      </p>

      <h2>8. How long we keep it</h2>
      <p>
        We keep personal data only as long as needed for the purpose it was collected for. Google
        Business Profile data, WhatsApp messages and booking data are kept while the client's RaaS
        subscription is active, and deleted within 30 days after the subscription ends or access is
        revoked, unless the law requires us to keep it longer. Invoices and accounting records are
        kept as required by Indian tax law.
      </p>

      <h2>9. Revoking Google access and requesting deletion</h2>
      <ul>
        <li>
          You can revoke our access to your Google account at any time from{" "}
          <a
            href="https://myaccount.google.com/permissions"
            target="_blank"
            rel="noopener noreferrer"
          >
            your Google Account permissions page
          </a>
          , or by removing us as a manager in your Google Business Profile settings.
        </li>
        <li>
          To ask us to delete your data, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We will
          confirm and delete it within 30 days, except data we must keep by law.
        </li>
      </ul>

      <h2>10. Your rights under India's DPDP Act, 2023</h2>
      <p>
        Under the Digital Personal Data Protection Act, 2023, you have the right to access a summary
        of your personal data we process, to correct, complete or update it, to have it erased, to
        withdraw consent at any time, to nominate another person to exercise your rights, and to
        have your grievances addressed. Withdrawing consent does not affect processing done before
        you withdrew it. To use these rights, or to raise a grievance, email{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. If you are not satisfied with our response, you may
        complain to the Data Protection Board of India.
      </p>

      <h2>11. Security</h2>
      <p>
        We use reasonable technical and organisational measures to protect personal data, including
        encrypted connections, access controls and limiting access to staff who need it.
      </p>

      <h2>12. Children</h2>
      <p>
        Our services are for businesses and are not directed at children. We do not knowingly
        collect personal data from children.
      </p>

      <h2>13. Changes</h2>
      <p>
        We may update this policy. The "last updated" date above shows the latest version. If we
        make significant changes, we will tell clients by email.
      </p>

      <h2>14. Contact</h2>
      <p>
        Vertex Media House · Vertex Tech House, Ahmedabad, Gujarat, India.
        <br />
        Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
    </LegalPage>
  );
}
