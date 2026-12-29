'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics';

/** Counts WhatsApp intent once per click, wherever the link appears. */
export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest<HTMLAnchorElement>('a[href*="wa.me/"]');
      if (!link) return;
      trackEvent('whatsapp_click', {
        page_path: window.location.pathname,
        link_type: link.href.includes('wa.me/c/') ? 'catalogue' : 'chat',
        link_text: link.textContent?.trim().slice(0, 80) || undefined,
        link_position: link.dataset.analyticsPosition || undefined,
      });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
