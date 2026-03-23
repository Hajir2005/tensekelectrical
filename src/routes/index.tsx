import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Coverage } from "@/components/Coverage";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <Process />
        <Contact />
        <Coverage />
      </main>
      <Footer />
    </div>
  );
}
