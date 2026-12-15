import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-top">
        <Link className="wordmark" href="/">EVOLVE<span>®</span><small>BUSINESS SUMMIT</small></Link>
        <span>BUILDING BEYOND SURVIVAL</span>
      </div>
      <div className="not-found-content">
        <p>PAGE NOT FOUND · 404</p>
        <h1>This isn’t<br/><em>the room.</em></h1>
        <span>The page you’re looking for may have moved, or the link may be incorrect.</span>
        <Link href="/" className="not-found-link">Back to the summit <b>↗</b></Link>
      </div>
      <div className="not-found-bottom"><span>EVOLVE BUSINESS SUMMIT</span><span>MARCH 2027 · NIGERIA</span></div>
    </main>
  );
}
