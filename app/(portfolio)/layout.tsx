import { Footer } from '@/components/portfolio/Footer';
import { Header } from '@/components/portfolio/Header';
import { PortfolioMotion } from '@/components/portfolio/PortfolioMotion';
import { SkipLink } from '@/components/ui';

const PortfolioLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <>
    <SkipLink />
    <Header />
    {children}
    <PortfolioMotion />
    <Footer />
  </>
);

export default PortfolioLayout;
