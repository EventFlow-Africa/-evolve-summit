import ParticleField from "./ParticleField";
import Button from "./Button";
import SplitText from "./SplitText";

export default function ComingSoon({ title }: { title: string }) {
  return (
    <section className="relative grid min-h-screen place-items-center overflow-hidden bg-navy-950 px-5 text-center text-white grid-bg">
      <ParticleField count={60} />
      <div className="relative">
        <p className="mb-4 text-[11px] font-bold tracking-[0.3em] text-sky uppercase">Evolve Business Summit</p>
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-extrabold">
          <SplitText text={title} mode="flip" charClassName="grad-text" />
        </h1>
        <p className="mx-auto mt-6 max-w-md text-white/70">This page is on its way. In the meantime, head back to the main page.</p>
        <div className="mt-8">
          <Button href="/">Back home</Button>
        </div>
      </div>
    </section>
  );
}
