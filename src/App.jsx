import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="relative min-h-screen text-foreground">
      <Background />
      {/* Navbar */}
      <Navbar />

 {/* Main Content */}
 <main>
 <Hero />
 <Skills />
 <Projects />
 <Education />
 <Certifications />
 <Contact />
 </main>

 {/* Footer */}
 <Footer />
 </div>
 );
}

export default App;
