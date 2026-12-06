import { seoCopy } from '@/constants/seo';
import { renderPageImage } from '@/lib/seo/renderPageImage';

export const contentType = 'image/png';

export default function OpenGraphImage() {
  return renderPageImage(seoCopy.home.imageTitle);
}
