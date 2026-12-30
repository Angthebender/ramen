import { ReactNode, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Logo } from "../art/Logo";
import { Icon } from "../art/Scenes";

export const useTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} · Ramenew` : "Ramenew · ramen recipes, drawn by hand";
  }, [title]);
};

export const Layout = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  // Braces matter: newer browsers return a promise from scrollTo, and React would call it as a cleanup.
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  if (/\/cook$/.test(pathname)) return <>{children}</>;
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <Link to="/" className="brand" aria-label="Ramenew home"><Logo /></Link>
        <nav aria-label="Main">
          <NavLink to="/search"><Icon kind="search" />All ramen</NavLink>
          <NavLink to="/basics">Basics</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer>
        <svg className="ink squiggle" viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true">
          <path className="l" d="M2 6C20 0 30 12 50 6S80 0 100 6S130 12 150 6S180 0 200 6S230 12 250 6S280 0 300 6S330 12 350 6S380 0 398 6" />
        </svg>
        <p>Made for slurping. <Link to="/about">About this project</Link></p>
      </footer>
    </>
  );
};
