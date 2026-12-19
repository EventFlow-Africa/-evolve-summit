import Hero from "@/components/sections/Hero";
import Ribbons from "@/components/sections/Ribbons";
import Intro from "@/components/sections/Intro";
import About from "@/components/sections/About";
import Audience from "@/components/sections/Audience";
import Experience from "@/components/sections/Experience";
import Masterclass from "@/components/sections/Masterclass";
import Speakers from "@/components/sections/Speakers";
import Networking from "@/components/sections/Networking";
import Tickets from "@/components/sections/Tickets";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Ribbons />
      <Intro />
      <About />
      <Audience />
      <Experience />
      <Masterclass />
      <Speakers />
      <Networking />
      <Tickets />
      <Faq />
      <FinalCta />
    </>
  );
}
