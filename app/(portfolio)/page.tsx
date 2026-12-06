import { LandingShowcase } from '@/components/portfolio/LandingShowcase';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/constants/site';
import { createStaticPageMetadata } from '@/lib/seo/createStaticPageMetadata';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  ...createStaticPageMetadata({
    title: siteConfig.profileTitle,
    description: siteConfig.description,
    path: '/',
    type: 'profile',
  }),
  title: { absolute: siteConfig.profileTitle },
};

const Home = () => {
  return (
    <>
      <JsonLd />
      <LandingShowcase />
    </>
  );
};

export default Home;
