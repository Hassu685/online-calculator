import Link from 'next/link';
import { siteConfig } from '@/lib/site';

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${siteConfig.name} home`}>
      <svg className="logo__mark" viewBox="0 0 28 28" width="28" height="28" aria-hidden="true" focusable="false">
        <rect x="1.5" y="1.5" width="25" height="25" rx="6" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M8 11h12M8 17h12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      <span className="logo__name">{siteConfig.name}</span>
    </Link>
  );
}
