import { ImageResponse } from 'next/og';

import { siteConfig } from '@/constants/site';

import { pageImageSize } from './pageImage';

export const renderPageImage = (title: string) =>
  new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        background: '#ffffff',
        borderTop: '18px solid #167a5b',
        color: '#15221e',
        padding: '76px 90px',
      }}
    >
      <div style={{ display: 'flex', width: 72, height: 10, borderRadius: 5, background: '#167a5b' }} />
      <div style={{ display: 'flex', fontSize: 68, fontWeight: 700, lineHeight: 1.13, letterSpacing: -2 }}>{title}</div>
      <div style={{ display: 'flex', fontSize: 34, color: '#11654b' }}>{siteConfig.name}</div>
    </div>,
    pageImageSize,
  );
