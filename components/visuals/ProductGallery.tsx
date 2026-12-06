import Image from 'next/image';

import { Reveal } from '@/components/motion/PortfolioMotion';
import { servoraScreenshots, type ProductScreenshot } from '@/content/screenshots';
import { visualCopy } from '@/content/visuals';

export const ProductFrame = ({ shot, compact = false }: { shot: ProductScreenshot; compact?: boolean }) => (
  <figure className={`product-frame ${shot.mobile && !compact ? 'product-frame-mobile' : ''}`}>
    {shot.src !== servoraScreenshots[0].src ? (
      <div className="browser-chrome" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    ) : null}
    <Image
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      sizes={compact ? '(max-width: 767px) 86vw, 560px' : '(max-width: 767px) 86vw, 450px'}
      loading="lazy"
    />
    <figcaption>
      <span>{shot.label}</span>
      <span>{visualCopy.screenshots.demo}</span>
    </figcaption>
  </figure>
);

export const ProductGallery = () => (
  <div className="product-gallery">
    <h3 className="product-gallery-title">{visualCopy.screenshots.title}</h3>
    <div className="product-gallery-grid">
      {servoraScreenshots.map((shot, index) => (
        <Reveal key={shot.src} delay={(index % 2) * 0.05}>
          <ProductFrame shot={shot} />
        </Reveal>
      ))}
    </div>
  </div>
);
