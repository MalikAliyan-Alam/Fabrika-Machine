import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import tartareImg from "@assets/generated_images/michelin_star_wagyu_beef_tartare.png";
import pastaImg from "@assets/generated_images/luxury_truffle_pasta.png";

const MenuCard = ({ title, desc, price, img, delay }: { title: string, desc: string, price: string, img: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    className="group relative cursor-pointer"
  >
    <div className="relative h-[400px] w-full overflow-hidden rounded-sm mb-6">
      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
      <img 
        src={img} 
        alt={title}
        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out" 
      />
      
      <div className="absolute top-6 right-6 z-20 glass-panel px-4 py-2 bg-black/40 backdrop-blur-md border-white/5 card-border-thin">
        <span className="text-primary font-serif italic text-xl">{price}</span>
      </div>
    </div>
    
    <div className="space-y-2 relative pl-4 border-l border-transparent group-hover:border-primary transition-colors duration-300">
      <h3 className="text-2xl font-serif text-white group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-sm text-muted-foreground font-light leading-relaxed max-w-sm">{desc}</p>
      
      <div className="pt-4 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
        <span className="text-xs uppercase tracking-widest text-white flex items-center gap-2">
          Order Now <ArrowRight className="w-4 h-4 text-primary" />
        </span>
      </div>
    </div>
  </motion.div>
);

export default function MenuSection() {
  return (
    <section id="menu" className="py-32 relative bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <h2 className="text-primary text-xs tracking-[0.4em] uppercase mb-4">The Collection</h2>
            <h3 className="text-5xl md:text-7xl font-serif text-white">Culinary <span className="italic text-white/50">Art</span></h3>
          </div>
          <button className="hidden md:block text-white hover:text-primary transition-colors text-xs tracking-widest border-b border-white/20 pb-1 mt-8 md:mt-0">
            VIEW FULL MENU
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          <MenuCard 
            title="Wagyu Tartare"
            desc="A5 Japanese Wagyu, gold leaf, truffle emulsion, quail egg yolk, served with charcoal crackers."
            price="$85"
            img={tartareImg}
            delay={0.2}
          />
          <div className="md:mt-32">
            <MenuCard 
              title="Truffle Tagliolini"
              desc="Hand-made pasta, shaved winter black truffle, 36-month aged parmesan, liquid gold butter sauce."
              price="$62"
              img={pastaImg}
              delay={0.4}
            />
          </div>
        </div>
      </div>
    </section>
  );
}