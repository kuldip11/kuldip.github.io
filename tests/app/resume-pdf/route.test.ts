// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { GET } from '@/app/resume.pdf/route';

// Test the actual downloadable asset instead of mocking away the filesystem.
describe('public resume download', () => {
  it('serves the reviewed PDF as an attachment', async () => {
    const response = await GET();
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('application/pdf');
    expect(response.headers.get('content-disposition')).toContain('attachment');
    const bytes = Buffer.from(await response.arrayBuffer());
    expect(bytes.subarray(0, 5).toString()).toBe('%PDF-');
    expect(bytes.length).toBeGreaterThan(1000);
  });
});
