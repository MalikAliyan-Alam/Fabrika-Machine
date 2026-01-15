import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/dark_luxury_liquid_gold_background.png";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax-like scale */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img 
            src={heroBg} 
            alt="Dark Luxury Background" 
            className="w-full h-full object-cover opacity-60"
          />
        </motion.div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-end pb-32 md:pb-0 md:items-center h-full">
        
        <div className="w-full md:w-2/3 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-metallic text-sm md:text-base tracking-[0.3em] uppercase mb-4 font-sans font-medium">
              Astoria • New York
            </h2>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-white leading-[0.9]">
              Where <span className="text-primary italic">Night</span><br />
              Meets <span className="italic text-white/80">Gold</span>
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-md text-white/60 text-lg font-light leading-relaxed border-l border-primary/30 pl-6"
          >
            A sanctuary of taste and sound. Experience the fusion of michelin-grade dining and immersive nightlife.
          </motion.p>
        </div>

        {/* Floating Element */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="hidden md:flex flex-col items-end w-1/3 text-right"
        >
          <div className="glass-panel p-8 backdrop-blur-xl bg-white/5 border-white/10 max-w-xs transform rotate-2 hover:rotate-0 transition-transform duration-500">
             <span className="block text-4xl font-serif text-primary mb-2">08:00 PM</span>
             <span className="block text-white/50 text-xs tracking-widest uppercase mb-6">Next Event Starts</span>
             <button className="w-full py-3 bg-white text-black font-sans text-xs font-bold tracking-widest hover:bg-primary transition-colors">
               VIEW GUESTLIST
             </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/30">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}