import Career from "@/components/Career";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Products from "@/components/Products";
import Projects from "@/components/Projects";
import RevealOnScroll from "@/components/RevealOnScroll";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Intro />
        <Projects />
        <Products />
        <Skills />
        <Career />
      </main>
      <Contact />
      <RevealOnScroll />
    </>
  );
}
