import About from "@/sections/About";
import Contact from "@/sections/Contact";
import Designs from "@/sections/Designs";
import Experience from "@/sections/Experience";
import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import Services from "@/sections/Services";
import Skills from "@/sections/Skills";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Designs />
      <Services />
      <Contact />
    </>
  );
}
