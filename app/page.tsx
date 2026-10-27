import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Nav from "@/components/Nav";
import Offers from "@/components/Offers";
import Preloader from "@/components/Preloader";
import Retreat from "@/components/Retreat";
import Reveals from "@/components/Reveals";
import Stay from "@/components/Stay";

export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Stay />
        <About />
        <Retreat />
        <Offers />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <Reveals />
    </>
  );
}
