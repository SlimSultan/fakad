import NewYearIntro from "./components/NewYearIntro";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import HSE from "@/components/HSE";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { BackToTop } from "@/components/ui";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-600">
      <NewYearIntro />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <HSE />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
