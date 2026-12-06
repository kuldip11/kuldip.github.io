import { PageTransition, PortfolioMotion } from '@/components/motion/PortfolioMotion';
import { Footer } from '@/components/portfolio/Footer';
import { Header } from '@/components/portfolio/Header';
import { SkipLink } from '@/components/ui';

const PortfolioLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <PortfolioMotion>
    <SkipLink />
    <Header />
    <PageTransition>{children}</PageTransition>
    <Footer />
  </PortfolioMotion>
);

export default PortfolioLayout;
