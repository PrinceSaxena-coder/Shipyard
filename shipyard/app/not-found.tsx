import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 · LOST AT SEA</p>
      <h1>This page drifted<br />out of view.</h1>
      <p>That item isn’t in our collection. Let’s get you back to shore.</p>
      <Link className="button button-dark" href="/">Return to the collection <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
