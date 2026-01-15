import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { addOrderToAI } from "@/components/ui/AIChat";
import cocktailImg from "@assets/generated_images/signature_gold_cocktail_high-end_photography.png";
import dinnerImg from "@assets/generated_images/exotic_dinner_plating_luxury_photography.png";
import brunchImg from "@assets/generated_images/weekend_brunch_luxury_setting_photography.png";

const BentoItem = ({ title, category, price, img, className, delay }: { title: string, category: string, price: string, img: string, className: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    className={`group relative overflow-hidden rounded-[20px] glass-panel bg-black/40 border-white/5 ${className}`}
  >
    <img 
      src={img} 
      alt={title} 
      className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-700 group-hover:scale-110 transition-transform duration-1000"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
    
    <div className="absolute inset-0 p-8 flex flex-col justify-end items-start">
      <div className="flex justify-between items-center w-full mb-2">
        <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold">{category}</span>
        <span className="glass-panel px-3 py-1 text-primary text-xs font-serif italic card-border-thin">{price}</span>
      </div>
      <h3 className="text-2xl md:text-3xl font-serif text-white mb-6">{title}</h3>
      
      <button 
        onClick={() => addOrderToAI(title)}
        className="flex items-center gap-2 px-6 py-3 bg-primary text-black text-[10px] font-bold uppercase tracking-widest rounded-full opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-xl shadow-primary/20"
      >
        <Plus className="w-3 h-3" /> Quick Add
      </button>
    </div>
  </motion.div>
);

export default function BentoMenu() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center">
          <h2 className="text-primary text-xs tracking-[0.4em] uppercase mb-4">The Selection</h2>
          <h3 className="text-5xl md:text-7xl font-serif text-white">Curated <span className="italic text-white/50">Experiences</span></h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[1000px] md:h-[700px]">
          <BentoItem 
            title="The Alchemist"
            category="Signature Cocktails"
            price="$28"
            img={cocktailImg}
            className="md:col-span-7"
            delay={0.1}
          />
          <BentoItem 
            title="A5 Wagyu Gold"
            category="Exotic Dinner"
            price="$145"
            img={dinnerImg}
            className="md:col-span-5"
            delay={0.2}
          />
          <BentoItem 
            title="Royal Brunch"
            category="Weekend Brunch"
            price="$85"
            img={brunchImg}
            className="md:col-span-12"
            delay={0.3}
          />
        </div>
      </div>
    </section>
  );
}