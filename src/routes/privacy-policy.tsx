import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { breadcrumbs, seo } from "@/lib/seo";

const EMAIL = "dhrumil@vertexmediahouse.com";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    seo({
      title: "Privacy Policy | Vertex Media House",
      description:
        "How Vertex Media House and Vertex Tech House collect, use, store and protect personal data.",
      path: "/privacy-policy",
      jsonLd: [breadcrumbs(["Privacy Policy", "/privacy-policy"])],
    }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated="29 December 2026">
      <h2>1. Who we are</h2>
      <p>
        This website is operated by Vertex Media House and its sister studio Vertex Tech House
        ("Vertex", "we", "us"), based in Ahmedabad, Gujarat, India. For any privacy question, write
        to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
      <p>
        This policy explains what personal data we collect, why we collect it, how long we keep it,
        and the choices you have. It applies to this website and our video editing services.
      </p>

      <h2>2. Data we collect</h2>
      <ul>
        <li>
          <b>Contact details:</b> name, business name, email address, phone or WhatsApp number, and
          anything you send us through forms, email, WhatsApp or a booked call.
        </li>
        <li>
          <b>Project files:</b> footage, brand assets and other material you share with us for a
          project.
        </li>
        <li>
          <b>Website usage data:</b> standard analytics (pages viewed, device and browser type,
          approximate location) collected through Google Analytics and Google Tag Manager.
        </li>
      </ul>

      <h2>3. Why we use it</h2>
      <ul>
        <li>To provide the services a client has asked for.</li>
        <li>To communicate with you about your projects, invoices and support.</li>
        <li>To understand how our website is used and improve it.</li>
        <li>To meet legal, tax and accounting obligations.</li>
      </ul>

      <h2>4. Sharing</h2>
      <p>
        We do not sell personal data. We share it only with service providers who help us run our
        services (for example hosting, file transfer, scheduling and email), under contracts that
        require them to protect it, or when the law requires us to.
      </p>

      <h2>5. Where data is stored</h2>
      <p>
        We store client and project data in India. Some service providers we rely on (such as
        Google) may process data on their own infrastructure under their own privacy terms.
      </p>

      <h2>6. How long we keep it</h2>
      <p>
        We keep personal data only as long as needed for the purpose it was collected for, unless
        the law requires us to keep it longer. Invoices and accounting records are kept as required
        by Indian tax law.
      </p>

      <h2>7. Requesting deletion</h2>
      <p>
        To ask us to delete your data, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We will confirm
        and delete it within 30 days, except data we must keep by law.
      </p>

      <h2>8. Your rights under India's DPDP Act, 2023</h2>
      <p>
        Under the Digital Personal Data Protection Act, 2023, you have the right to access a summary
        of your personal data we process, to correct, complete or update it, to have it erased, to
        withdraw consent at any time, to nominate another person to exercise your rights, and to
        have your grievances addressed. Withdrawing consent does not affect processing done before
        you withdrew it. To use these rights, or to raise a grievance, email{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. If you are not satisfied with our response, you may
        complain to the Data Protection Board of India.
      </p>

      <h2>9. Security</h2>
      <p>
        We use reasonable technical and organisational measures to protect personal data, including
        encrypted connections, access controls and limiting access to staff who need it.
      </p>

      <h2>10. Children</h2>
      <p>
        Our services are for businesses and creators and are not directed at children. We do not
        knowingly collect personal data from children.
      </p>

      <h2>11. Changes</h2>
      <p>
        We may update this policy. The "last updated" date above shows the latest version. If we
        make significant changes, we will tell clients by email.
      </p>

      <h2>12. Contact</h2>
      <p>
        Vertex Media House · Vertex Tech House, Ahmedabad, Gujarat, India.
        <br />
        Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
    </LegalPage>
  );
}
