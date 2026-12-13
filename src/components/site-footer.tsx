import { Link } from "@tanstack/react-router";
import { XLogo } from "@/components/x-logo";
import { openCookieSettings } from "@/lib/analytics";
import { SITE_AUTHOR } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-bg py-10 text-sm text-muted">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
        <p>© 2026 muskonomia.pl — świat Elona Muska</p>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <Link to="/o-serwisie" className="hover:text-fg">
            O serwisie
          </Link>
          <button type="button" onClick={openCookieSettings} className="text-inherit hover:text-fg">
            Ustawienia cookies
          </button>
          <Link to="/polityka-prywatnosci" className="hover:text-fg">
            Polityka prywatności
          </Link>
          <Link to="/fsd-tracker" className="hover:text-fg">
            FSD Tracker
          </Link>
          <Link to="/robotaxi-tracker" className="hover:text-fg">
            Robotaxi Tracker
          </Link>
          <Link to="/huby" className="hover:text-fg">
            Huby
          </Link>
          <Link to="/archiwum" className="hover:text-fg">
            Archiwum
          </Link>
          <a href="/rss.xml" className="hover:text-fg">
            RSS
          </a>
          <a
            href="https://x.com/Muskonomia"
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-fg"
          >
            <XLogo className="h-4 w-4" />
            Śledź na X
          </a>
          <a href="mailto:sebanrgcrypto@gmail.com" className="hover:text-fg">
            Kontakt
          </a>
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-6xl px-5 text-center text-sm text-muted">{SITE_AUTHOR}</p>
    </footer>
  );
}
