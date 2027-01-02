import { useEffect, useState } from 'react';
import { readMarketplace } from '../store/marketplaceStore';

export default function useMarketplaceSync() {
  const [market, setMarket] = useState(() => readMarketplace());

  useEffect(() => {
    const sync = () => setMarket(readMarketplace());
    window.addEventListener('cartnova-marketplace-updated', sync);
    window.addEventListener('storage', sync);
    let ch;
    try {
      ch = new BroadcastChannel('cartnova-sync');
      ch.onmessage = sync;
    } catch {}
    return () => {
      window.removeEventListener('cartnova-marketplace-updated', sync);
      window.removeEventListener('storage', sync);
      ch?.close();
    };
  }, []);

  return market;
}
