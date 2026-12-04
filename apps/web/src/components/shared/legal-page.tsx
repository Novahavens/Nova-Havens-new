import type { ReactNode } from 'react';

import { JsonLd } from '@/components/shared/json-ld';
import { CONTACT } from '@/config/site';
import { breadcrumbSchema, graph, webPageSchema } from '@/lib/seo';

interface LegalPageProps {
  title: string;
  path: string;
  dateLine: string;
  testId: string;
  contactEmail: string;
  children: ReactNode;
}

/**
 * Shared shell for the Privacy Policy and Terms of Service pages.
 */
export function LegalPage({ title, path, dateLine, testId, contactEmail, children }: LegalPageProps) {
  return (
    <div className="mx-auto max-w-prose-wide w-full px-4 md:px-8 py-20 pb-32">
      <JsonLd
        data={graph(
          webPageSchema({ path, name: title, description: `${title} for Nova Havens.` }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: title, path },
          ]),
        )}
      />
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4" data-testid={testId}>
        {title}
      </h1>
      <p className="text-muted-foreground mb-12">{dateLine}</p>
      <div className="prose prose-invert prose-p:text-muted-foreground prose-p:leading-relaxed prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-12 prose-h2:mb-6 max-w-none">
        {children}
        <h2>Contact Us</h2>
        <p>If you have any questions or concerns about this document, please contact us at:</p>
        <p>
          <a href={`mailto:${contactEmail}`} className="text-primary hover:underline">
            {contactEmail}
          </a>
          <br />
          <a href={CONTACT.phone.href} className="text-primary hover:underline">
            {CONTACT.phone.display}
          </a>
          <br />
          {CONTACT.address.locality}, {CONTACT.address.region}
        </p>
      </div>
    </div>
  );
}
