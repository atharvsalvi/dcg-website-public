'use client';

import { usePathname } from 'next/navigation';

export default function AlertWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === '/onboarding' || pathname === '/protected/dashboard') {
    return null;
  }

  return <>{children}</>;
}