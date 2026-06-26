import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Certificates from "./components/certificates";
import TrivNestGallery from "./components/TrivNestGallery";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <TrivNestGallery />
      <Education />
      <Experience />
      <Certificates />
      <Contact />
      <Footer />
    </>
  );
}

export default App;