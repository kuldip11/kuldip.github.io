import { LandingShowcase } from '@/components/portfolio/LandingShowcase';
import { JsonLd } from '@/components/seo/JsonLd';
import { seoCopy } from '@/constants/seo';
import { createStaticPageMetadata } from '@/lib/seo/createStaticPageMetadata';

import type { Metadata } from 'next';

export const metadata: Metadata = createStaticPageMetadata({
  ...seoCopy.home,
  path: '/',
  type: 'profile',
});

const Home = () => {
  return (
    <>
      <JsonLd />
      <LandingShowcase />
    </>
  );
};

export default Home;
