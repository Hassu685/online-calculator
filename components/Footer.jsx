import Link from 'next/link';
import Logo from './Logo';
import { CALCULATORS } from '@/lib/registry';
import { legalNav, siteConfig } from '@/lib/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p className="footer-brand__text">
            Free online calculators and tools for math, finance, health, students and everyday numbers.
          </p>
        </div>

        <nav aria-label="Footer: site" className="footer-col">
          <h2 className="footer-col__title">Site</h2>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/calculators">Calculators</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>

        <nav aria-label="Footer: calculators" className="footer-col footer-col--wide">
          <h2 className="footer-col__title">Calculators</h2>
          <ul className="footer-tools">
            {CALCULATORS.map((calc) => (
              <li key={calc.slug}>
                <Link href={`/calculators/${calc.slug}`}>{calc.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer: legal" className="footer-col">
          <h2 className="footer-col__title">Legal</h2>
          <ul>
            {legalNav.filter((item) => item.href !== '/contact').map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>© {year} {siteConfig.name}. All rights reserved.</p>
        <p className="footer-bottom__note">Results are for general information only.</p>
      </div>
    </footer>
  );
}
