const LOGO_SRC = "/logo.png";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={LOGO_SRC} alt="EVOLVE Business Summit" className={`block h-11 w-auto md:h-12 ${className}`} />
  );
}