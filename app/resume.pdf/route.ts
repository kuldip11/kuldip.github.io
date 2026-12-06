import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { RESUME_CONFIG } from '@/constants/config/resume.constants';

export const runtime = 'nodejs';

// Serve the reviewed, phone-free local PDF. An unreviewed remote blob must not
// silently replace it and reintroduce private contact information.
export const GET = async () =>
  new Response(await readFile(path.join(process.cwd(), 'public', RESUME_CONFIG.fallbackAsset)), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${RESUME_CONFIG.downloadFilename}"`,
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
