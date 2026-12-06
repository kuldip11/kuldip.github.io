import { siteConfig } from '@/constants/site';

export const JsonLd = () => {
  const personId = `${siteConfig.url}/${siteConfig.personId}`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: siteConfig.name,
        jobTitle: siteConfig.role,
        url: siteConfig.url,
        sameAs: [siteConfig.linkedin, siteConfig.github],
        knowsAbout: ['React', 'Next.js', 'TypeScript', 'Frontend architecture', 'Web performance', 'Accessibility'],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Pune',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        name: siteConfig.name,
        url: siteConfig.url,
        publisher: { '@id': personId },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
};
