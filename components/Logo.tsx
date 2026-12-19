import { ArrowUpRight } from "lucide-react";

/**
 * Placeholder wordmark. Replace with your real logo file:
 *   <Image src="/logo.svg" ... />
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-white ${className}`} aria-label="EVOLVE Business Summit">
      <span className="relative grid h-9 w-9 place-items-center bg-white text-navy-900 [clip-path:polygon(0_0,100%_0,100%_62%,62%_62%,62%_100%,0_100%)]">
        <ArrowUpRight className="-mt-1 -ml-1 h-6 w-6" strokeWidth={3.2} />
      </span>
      <span className="font-head text-[13px] font-extrabold leading-[0.9] tracking-tight uppercase">
        Evolve
        <br />
        Business
        <br />
        Summit
      </span>
    </span>
  );
}
