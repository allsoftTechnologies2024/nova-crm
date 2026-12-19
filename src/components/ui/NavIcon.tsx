'use client';

import type { LucideIcon } from 'lucide-react';
import { useLinkStatus } from 'next/link';

// Icon inside a nav <Link>. Pulses while the click is still waiting for the next screen (slow network, or
// `next dev`, where links aren't prefetched), so a click always gets an immediate response.
export default function NavIcon({ icon: Icon, className = '', strokeWidth }: { icon: LucideIcon; className?: string; strokeWidth?: number }) {
  const { pending } = useLinkStatus();
  return <Icon className={`${className} ${pending ? 'animate-pulse' : ''}`} strokeWidth={strokeWidth} />;
}
