
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import BenefitsSection from "@/components/benefits-section";
import FeaturedSection from "@/components/featured-section";
import WatchLiveSection from "@/components/watch-live-section";
import TestimonialsSection from "@/components/testimonials-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      <section id="hero">
        <HeroSection />
      </section>
      
      <section id="benefits">
        <BenefitsSection />
      </section>
      
      <section id="featured">
        <FeaturedSection />
      </section>
      
      <section id="watch-live">
        <WatchLiveSection />
      </section>
      
      <section id="testimonials">
        <TestimonialsSection />
      </section>
      
      <section id="contact">
        <ContactSection />
      </section>
      
      <Footer />
    </main>
  );
}
