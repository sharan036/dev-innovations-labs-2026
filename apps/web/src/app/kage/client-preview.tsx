'use client';

import dynamic from 'next/dynamic';

// The published frame tracks its load event. Mount after hydration so the
// browser cannot load the local iframe before React attaches that handler.
const KageScene = dynamic(() => import('./scene').then(module => module.Scene), {
  ssr: false,
  loading: () => (
    <div role="status" style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', background: '#05070a', color: '#dfe7e0' }}>
      Loading Kage…
    </div>
  ),
});

export function ClientPreview() {
  return <KageScene />;
}
