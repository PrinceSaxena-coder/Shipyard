import Link from "next/link";

export default function Navbar() {
  return (
    <header className="site-header">
      <Link href="/" className="brand"><span className="brand-mark" aria-hidden="true" />SHIPYARD</Link>
      <span className="header-note">USEFUL THINGS, WELL MADE</span>
      <Link href="/#catalog" className="header-link">Shop the collection <span aria-hidden="true">↗</span></Link>
    </header>
  );
}
