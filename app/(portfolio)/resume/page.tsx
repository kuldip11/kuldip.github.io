import { ResumePageContent } from '@/components/resume/ResumePageContent';
import { seoCopy } from '@/constants/seo';
import { createStaticPageMetadata } from '@/lib/seo/createStaticPageMetadata';

import type { Metadata } from 'next';

export const metadata: Metadata = createStaticPageMetadata({
  title: seoCopy.resume.title,
  description: seoCopy.resume.description,
  path: '/resume',
  type: 'website',
});
const ResumePage = () => (
  <>
    <ResumePageContent />
  </>
);

export default ResumePage;
