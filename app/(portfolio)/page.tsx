import { PortfolioHome } from '@/components/portfolio/PortfolioHome';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/constants/site';
import { createStaticPageMetadata } from '@/lib/seo/createStaticPageMetadata';

export const metadata = createStaticPageMetadata({
  title: `${siteConfig.name} — ${siteConfig.role}`,
  description: siteConfig.description,
  path: '/',
  type: 'profile',
});

export default function Home() {
  return (
    <>
      <JsonLd />
      <PortfolioHome />
    </>
  );
}
