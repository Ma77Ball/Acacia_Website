import Link from "next/link";
import { SiteHeader } from "./SiteHeader";
import { NAV, PROFILE, Socials } from "./content";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell" id="top">
      <SiteHeader />
      <main>{children}</main>
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-top">
            <Link href="/" className="brand brand--footer">
              Acacia<span className="brand-dot">·</span>Faucett
            </Link>
            <nav className="footer-nav" aria-label="Footer">
              {NAV.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}
            </span>
            <Socials />
          </div>
        </div>
      </footer>
    </div>
  );
}
