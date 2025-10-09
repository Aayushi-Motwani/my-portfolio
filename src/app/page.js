
import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Projects from "@/components/Project";

export default function Home() {
  return (
      <main >
        <Hero/>
        <Projects/>
        <About />
        <Contact/>
      </main>
  );
}
