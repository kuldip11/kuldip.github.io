import motion from '../PortfolioMotion.module.css';

import { LandingCapabilities, LandingTechnology } from './CapabilitiesTechStack';
import { EngineeringPrinciples } from './EngineeringPrinciples';
import { FeaturedWork } from './FeaturedWork';
import { LandingAbout } from './LandingAbout';
import { LandingExperience } from './LandingExperience';
import { LandingHero } from './LandingHero';

export const LandingShowcase = () => (
  <main id="main-content" tabIndex={-1} className={`relative overflow-x-clip bg-page text-foreground ${motion.home}`}>
    <LandingHero />
    <LandingAbout />
    <LandingCapabilities />
    <FeaturedWork />
    <LandingExperience />
    <LandingTechnology />
    <EngineeringPrinciples />
  </main>
);
