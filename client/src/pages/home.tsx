import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import MenuSection from "@/components/sections/MenuSection";
import BentoMenu from "@/components/sections/BentoMenu";
import VIPSection from "@/components/sections/VIPSection";
import EventShowcase from "@/components/sections/EventShowcase";
import LocationSection from "@/components/sections/LocationSection";
import AIChat from "@/components/ui/AIChat";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black">
      <Navbar />
      
      <main>
        <Hero />
        <MenuSection />
        <BentoMenu />
        <EventShowcase />
        <VIPSection />
        <LocationSection />
      </main>

      <footer className="py-12 border-t border-white/5 bg-black">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center opacity-40 hover:opacity-100 transition-opacity duration-500">
          <p className="text-xs font-sans tracking-widest uppercase">© 2025 Fabrika Astoria</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-xs font-sans tracking-widest uppercase hover:text-primary">Instagram</a>
            <a href="#" className="text-xs font-sans tracking-widest uppercase hover:text-primary">Facebook</a>
          </div>
        </div>
      </footer>

      <AIChat />
    </div>
  );
}