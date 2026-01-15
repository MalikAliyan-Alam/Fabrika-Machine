import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

export default function LocationSection() {
  const address = "33-02 36th Ave, Astoria, NY 11106";
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section className="py-32 bg-background border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-panel p-12 md:p-16 border-primary/20 bg-black/40 relative overflow-hidden rounded-[20px]"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-primary/20" />
            
            <h2 className="text-primary text-xs tracking-[0.5em] uppercase mb-12">The Destination</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-12 leading-tight">Visit Us in <br/><span className="italic text-white/50">Astoria</span></h3>
            
            <div className="space-y-8">
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Address</p>
                  <p className="text-white text-lg font-light group-hover:text-primary transition-colors">{address}</p>
                </div>
              </a>

              <a href="tel:+1234567890" className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Inquiries</p>
                  <p className="text-white text-lg font-light group-hover:text-primary transition-colors">+1 (718) 123-4567</p>
                </div>
              </a>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Hours</p>
                  <div className="text-white text-lg font-light space-y-1">
                    <p>Mon - Thu: 5PM - 12AM</p>
                    <p>Fri - Sat: 5PM - 4AM</p>
                    <p>Sun: 11AM - 11PM</p>
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={() => window.open(mapUrl, "_blank")}
              className="mt-16 w-full py-4 btn-champagne flex items-center justify-center gap-3 text-black font-bold text-xs tracking-[0.2em] uppercase hover:scale-[1.02] transition-transform"
            >
              <Navigation className="w-4 h-4" /> Get Directions
            </button>
          </motion.div>

          {/* Right: Map Embed */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="h-[600px] w-full relative group"
          >
            <div className="absolute inset-0 bg-primary/5 rounded-[20px] -m-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.383791040436!2d-73.92723362341513!3d40.7557434713871!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25f384469599b%3A0x7d656064f276685!2s33-02%2036th%20Ave%2C%20Astoria%2C%20NY%2011106!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus&style=feature:all|element:all|saturation:-100|lightness:-50|invert_lightness:true"
              className="w-full h-full rounded-[20px] border border-white/10 grayscale invert opacity-80"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
            ></iframe>
            {/* Overlay to match theme */}
            <div className="absolute inset-0 pointer-events-none rounded-[20px] ring-1 ring-inset ring-white/10" />
            <div className="absolute inset-0 pointer-events-none bg-primary/5 mix-blend-overlay rounded-[20px]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}