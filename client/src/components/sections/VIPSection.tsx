import { motion } from "framer-motion";

export default function VIPSection() {
  return (
    <section id="vip" className="py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-panel p-1 border-primary/20 bg-black/40"
          >
            <div className="border border-white/5 bg-[#0a0a0a] p-12 md:p-24 text-center relative overflow-hidden">
              {/* Decorative Lines */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
              
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block text-primary text-xs tracking-[0.5em] uppercase mb-8"
              >
                Exclusive Access
              </motion.span>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8"
              >
                Unlock The <br/><span className="italic text-primary">Night</span>
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-white/60 max-w-lg mx-auto mb-12 font-light leading-relaxed"
              >
                Experience Fabrika from the best seats in the house. Priority entry, personal concierge, and bespoke bottle service.
              </motion.p>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-12 py-4 btn-champagne text-black font-sans text-xs font-bold tracking-[0.2em] uppercase overflow-hidden group shadow-lg"
              >
                <span className="relative z-10">Book VIP Table</span>
                <div className="absolute inset-0 bg-white/10 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}