"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowUpRight, RefreshCw } from "lucide-react";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Keep the runtime error available to the framework without exposing details to visitors.
  }, []);

  return (
    <main className="error-page">
      <div className="error-top"><Link className="wordmark" href="/">EVOLVE<span>®</span><small>BUSINESS SUMMIT</small></Link><span>AN UNEXPECTED INTERRUPTION</span></div>
      <section className="error-content">
        <p>WE HIT A PAUSE.</p>
        <h1>Let’s get<br/><em>back on track.</em></h1>
        <span>Something interrupted this page. You can try again, or return to the summit homepage.</span>
        <div className="error-actions"><button onClick={() => reset()}>Try again <RefreshCw size={15}/></button><Link href="/">Back to homepage <ArrowUpRight size={15}/></Link></div>
      </section>
      <div className="error-bottom"><span>EVOLVE BUSINESS SUMMIT · 2027</span><span>BUILDING BEYOND SURVIVAL</span></div>
    </main>
  );
}
