import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import WhatsAppFloatButton from "./components/layout/WhatsAppFloatButton";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import Gallery from "./components/sections/Gallery";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Contact from "./components/sections/Contact";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloatButton />
    </>
  );
}

export default App;
