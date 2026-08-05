import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Concept from "@/components/Concept";
import WhyUs from "@/components/WhyUs";
import Gallery from "@/components/Gallery";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Concept />
        <WhyUs />
        <Gallery />
        <Pricing />
        <FAQ />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
