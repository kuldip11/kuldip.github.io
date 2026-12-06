import { siteConfig } from '@/constants/site';
import { portfolio } from '@/content/site';

export const JsonLd = () => {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${siteConfig.url}/#profile-page`,
    url: siteConfig.url,
    name: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntity: {
      '@type': 'Person',
      '@id': `${siteConfig.url}/${siteConfig.personId}`,
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      url: siteConfig.url,
      email: `mailto:${siteConfig.email}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressCountry: 'IN' },
      sameAs: [siteConfig.github, siteConfig.linkedin],
      knowsAbout: portfolio.stack.groups[0].items,
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
};
