import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Intro } from "@/components/Intro";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Motion } from "@/components/Motion";
import { Projects } from "@/components/Projects";
import { Stats } from "@/components/Stats";

export default function Home() {
  return (
    <>
      <Intro />
      <Motion />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Projects />
        <About />
        <Contact />
      </main>
    </>
  );
}
