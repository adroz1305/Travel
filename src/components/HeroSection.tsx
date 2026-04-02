import { motion } from "framer-motion";
import { Instagram, ChevronDown } from "lucide-react";
import heroImage from "@/assets/hero-beach.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Plage tropicale paradisiaque"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary font-body text-sm font-medium tracking-wide mb-6 backdrop-blur-sm border border-primary/20">
            🌴 3 étudiants · 1 mission · 0 excuse
          </span>
        </motion.div>

        <motion.h1
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-900 leading-[0.95] mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-foreground">Voyage plus.</span>
          <br />
          <span className="text-gradient-sunset">Paye moins.</span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-body leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          On te prouve que les plus beaux voyages ne coûtent pas une fortune.
          Astuces, bons plans et réductions massives, par des étudiants, pour des étudiants.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a
            href="https://instagram.com/cheap_trip_club"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-sunset font-display font-semibold text-primary-foreground text-lg shadow-glow-primary hover:scale-105 transition-transform duration-300"
          >
            <Instagram className="w-5 h-5" />
            Rejoins-nous sur Insta
          </a>
          <a
            href="#concept"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-foreground/20 text-foreground font-display font-medium text-lg hover:bg-foreground/5 transition-colors duration-300 backdrop-blur-sm"
          >
            Découvrir le concept
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-6 h-6 text-foreground/40" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
