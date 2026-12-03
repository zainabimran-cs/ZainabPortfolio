import About from "./components/About";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Quote from "./components/Quote";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <About />
        {/* <Quote
          heading={
            <>
              Stay <i>Hungry</i>, Stay <i>Foolish.</i>
            </>
          }
          author="Steve Jobs"
          description="Curiosity keeps me moving forward. Every project, challenge, and new tool brings an opportunity to learn something new."
        /> */}
        <Skills />
        <Journey />
        <Projects />
        <Quote
          heading={
            <>
              Impossible is <i>Nothing.</i>
            </>
          }
          author="Advertisement Campaign"
          description="Every skill I have today began as something I did not know yet. I treat hard problems as things to learn from, not reasons to stop, and I keep building until the idea works."
        />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
