import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import partyImg from "@assets/generated_images/exclusive_nightclub_atmosphere.png";
import brunchImg from "@assets/generated_images/luxury_champagne_brunch.png";

const EventCard = ({ title, date, img, type }: { title: string, date: string, img: string, type: string }) => (
  <div className="flex-shrink-0 w-[85vw] md:w-[600px] h-[500px] relative group overflow-hidden bg-secondary">
    <img 
      src={img} 
      alt={title} 
      className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500 scale-100 group-hover:scale-105 transition-transform duration-1000"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
    
    <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
      <span className="inline-block px-3 py-1 border border-white/20 text-white/80 text-[10px] uppercase tracking-widest mb-4 backdrop-blur-sm">
        {type}
      </span>
      <h3 className="text-4xl md:text-5xl font-serif text-white mb-2">{title}</h3>
      <p className="text-primary font-sans text-sm tracking-widest uppercase">{date}</p>
    </div>
  </div>
);

export default function EventShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });
  
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <section id="events" ref={containerRef} className="py-32 bg-background border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 mb-16 flex justify-between items-end">
        <div>
          <h2 className="text-primary text-xs tracking-[0.4em] uppercase mb-4">The Calendar</h2>
          <h3 className="text-5xl md:text-6xl font-serif text-white">Upcoming <span className="italic text-white/50">Events</span></h3>
        </div>
      </div>

      <div className="relative w-full overflow-x-auto pb-12 hide-scrollbar pl-6 md:pl-[max(2rem,calc((100vw-1280px)/2))]">
        <motion.div 
          className="flex gap-8"
          style={{ x: 0 }} // Horizontal scroll handled by native overflow for better mobile UX, animation can be added if needed
        >
          <EventCard 
            title="Midnight Gold"
            date="Every Saturday • 10PM"
            img={partyImg}
            type="Nightlife"
          />
          <EventCard 
            title="Sunkissed Brunch"
            date="Sundays • 12PM - 6PM"
            img={brunchImg}
            type="Day Club"
          />
          <EventCard 
            title="Velvet Jazz"
            date="Thursdays • 8PM"
            img={partyImg} // Reusing for demo, ideally unique
            type="Live Music"
          />
        </motion.div>
      </div>
    </section>
  );
}