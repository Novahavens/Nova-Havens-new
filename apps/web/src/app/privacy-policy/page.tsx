import type { Metadata } from 'next';

import { LegalPage } from '@/components/shared/legal-page';
import { COMPANY, CONTACT } from '@/config/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'The Nova Havens privacy policy explains what personal information we collect, how we use and share it, how long we keep it, and the choices and rights you have under US state privacy laws.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      dateLine="Last updated: December 4, 2026"
      testId="heading-privacy"
      contactEmail={CONTACT.email}
    >
      <p>
        This Privacy Policy explains how {COMPANY.legalName} (&quot;Nova Havens,&quot; &quot;we,&quot; &quot;us&quot;),
        based in Nashville, Tennessee, collects, uses, shares, and protects personal information when you visit
        novahavens.com, contact us, or use our furnished temporary housing coordination services. By using our website
        or services you acknowledge the practices described here.
      </p>

      <h2>1. Who We Are and Our Role</h2>
      <p>
        Nova Havens coordinates furnished temporary housing for policyholders displaced by insured property damage,
        typically under Additional Living Expense (ALE) coverage, and for property owners and managers who make homes
        available. When we handle claim and household information on behalf of an insurance carrier, adjuster, or
        relocation specialist, we act as that party&apos;s service provider and process the information to deliver the
        placement. The carrier&apos;s own privacy notice also applies to that information.
      </p>

      <h2>2. Information We Collect</h2>
      <p>The information we collect depends on how you interact with us:</p>
      <ul>
        <li>
          <strong>Families and policyholders:</strong> name, phone number, email address, mailing and loss-location
          address, household size and composition, pets, accessibility or mobility needs relevant to the placement,
          insurer, claim number, adjuster contact, coverage dates and budget, and housing preferences.
        </li>
        <li>
          <strong>Insurance professionals:</strong> name, employer, role, work contact details, and the claim and
          placement details you submit.
        </li>
        <li>
          <strong>Property owners and managers:</strong> name, contact details, property address, features, photos,
          availability, pricing, pet and accessibility policies, and related documentation.
        </li>
        <li>
          <strong>Website visitors:</strong> device and browser type, pages viewed, referring page, approximate location
          derived from IP address, and interactions such as button clicks, collected through analytics tools described
          in Section 7.
        </li>
        <li>
          <strong>Communications:</strong> the content of emails, text messages, form submissions, and notes of calls
          with our team. Calls to our lines may be logged and, where permitted by law and with notice, recorded.
        </li>
      </ul>
      <p>
        We try to collect only what is needed to place a household or list a property. Please do not send us Social
        Security numbers, payment card numbers, or detailed medical information; if a placement requires accessibility
        information, share only what is necessary.
      </p>

      <h2>3. Where Information Comes From</h2>
      <p>
        We collect information directly from you, from your insurance carrier, adjuster, or relocation specialist, from
        property owners and managers, from our website and communications tools, and from publicly available property
        listings and records.
      </p>

      <h2>4. How We Use Information</h2>
      <ul>
        <li>Coordinate, confirm, and manage housing placements and move-in and move-out logistics.</li>
        <li>Communicate with families, carriers, adjusters, and property owners about requests and stays.</li>
        <li>Verify, list, and manage properties in our network and match them to households.</li>
        <li>Prepare documentation and billing records for carriers and partners.</li>
        <li>Operate, secure, and improve our website and services, and measure how they are used.</li>
        <li>Comply with legal obligations, resolve disputes, and enforce our agreements.</li>
      </ul>

      <h2>5. How We Share Information</h2>
      <p>We share personal information only as needed to deliver our services:</p>
      <ul>
        <li>
          <strong>Insurance carriers, adjusters, and relocation specialists</strong> involved in the claim, for
          placement status, documentation, and billing.
        </li>
        <li>
          <strong>Property owners and managers</strong> who host a placement, limited to what is needed for the stay
          (for example, names, household size, pets, and dates).
        </li>
        <li>
          <strong>Service providers</strong> that process data for us under confidentiality obligations, including form
          and intake tools, customer and project management systems, telephone and messaging tools, hosting and database
          providers, analytics tools, and AI tools used for internal processing.
        </li>
        <li>
          <strong>Legal and safety recipients</strong> where required by law, subpoena, or legal process, or to protect
          the rights, property, or safety of families, our team, or others.
        </li>
        <li>
          <strong>Successors</strong> in a merger, acquisition, financing, or sale of assets, subject to this policy.
        </li>
      </ul>
      <p>
        We do not sell personal information, and we do not share it for cross-context behavioral advertising. We have
        not done so in the past 12 months.
      </p>

      <h2>6. Automated Processing and AI</h2>
      <p>
        Nova Havens uses automation and AI tools to organize claim information, search our property inventory, and
        suggest housing matches. Our team reviews placement recommendations before they are offered to a household, and
        these tools are not used to deny coverage or make insurance decisions, which remain with your carrier. If you
        have questions about automated processing, or want a person to review a placement decision, contact us.
      </p>

      <h2>7. Cookies, Analytics, and Similar Technologies</h2>
      <p>
        Our website uses privacy-focused analytics to understand traffic and which pages and buttons are used. Depending
        on configuration, this may include Umami, Vercel Web Analytics, and Google Analytics 4, which may set cookies or
        use similar identifiers. You can block or delete cookies in your browser settings and use browser or extension
        controls to limit tracking; the site continues to work without them. Embedded third-party forms (for example,
        our intake and contact forms) are hosted by the provider and are governed by that provider&apos;s privacy
        practices as well as this policy.
      </p>

      <h2>8. Calls and Text Messages</h2>
      <p>
        If you give us your phone number, we may call or text you about your housing request or property submission,
        such as to confirm details, share availability, and coordinate move-in. Message and data rates may apply. You
        can reply STOP to a text message to stop receiving texts, or tell us on a call that you prefer not to be
        contacted that way, although we may still need to reach you about an active placement.
      </p>

      <h2>9. Data Retention</h2>
      <p>
        We keep personal information only as long as needed for the purposes in this policy, including the life of the
        placement and the claim, and for legal, accounting, insurance-recordkeeping, and dispute-resolution purposes.
        When information is no longer needed, we delete it or de-identify it, unless the law requires us to keep it.
      </p>

      <h2>10. Data Security</h2>
      <p>
        We use administrative, technical, and physical safeguards appropriate to the sensitivity of the information,
        including encryption in transit, access controls limited to staff who need the data, and periodic reviews of our
        systems and vendors. No method of transmission or storage is completely secure, so we cannot guarantee absolute
        security. If a breach affects your information, we will notify you and regulators as required by law.
      </p>

      <h2>11. Your Privacy Rights</h2>
      <p>
        Depending on where you live, including California and other states with comprehensive privacy laws, you may have
        the right to:
      </p>
      <ul>
        <li>know what personal information we collect, use, and disclose, and request a copy;</li>
        <li>correct inaccurate information;</li>
        <li>request deletion of your personal information, subject to legal exceptions;</li>
        <li>opt out of the sale or sharing of personal information and of targeted advertising (we do neither);</li>
        <li>limit the use of sensitive personal information where applicable; and</li>
        <li>not be treated differently for exercising these rights.</li>
      </ul>
      <p>
        To make a request, email {CONTACT.email} or call {CONTACT.phone.display} and tell us what you are asking for. We
        will verify your identity by matching details you give us to our records, and respond within the time required
        by law (generally 45 days). You may use an authorized agent, and if we deny a request you may ask us to
        reconsider by replying to our response; you may also contact your state attorney general. In the past 12 months
        we have collected the categories of information listed in Section 2 and disclosed them for business purposes to
        the recipients listed in Section 5. California residents may also request information about disclosures of
        personal information to third parties for their direct marketing purposes; we make none.
      </p>
      <p>
        Where we process information on behalf of an insurance carrier, we may direct your request to that carrier,
        which controls the data.
      </p>

      <h2>12. Children&apos;s Privacy</h2>
      <p>
        Our website and services are directed to adults and are not intended for children under 13. We do not knowingly
        collect personal information from children. Household details provided by a parent or guardian may include the
        number or ages of children for placement purposes. If you believe a child has given us personal information
        directly, contact us and we will delete it.
      </p>

      <h2>13. Links and Third Parties</h2>
      <p>
        Our website may link to third-party sites and services, including carrier portals and social media pages. We are
        not responsible for their content or privacy practices, and we encourage you to read their policies.
      </p>

      <h2>14. Where We Operate</h2>
      <p>
        Our services are provided in the United States and information is processed in the United States. If you access
        the site from elsewhere, you understand your information will be transferred to and handled in the United
        States.
      </p>

      <h2>15. Changes to This Policy</h2>
      <p>
        We may update this policy as our practices or the law change. We will post the updated version with a new
        &quot;Last updated&quot; date and, for material changes, give additional notice by email or on the site.
        Continuing to use our services after an update means you accept the revised policy.
      </p>
    </LegalPage>
  );
}
