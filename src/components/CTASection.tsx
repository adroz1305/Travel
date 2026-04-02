import { motion } from "framer-motion";
import { Instagram, ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-card/30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/8 blur-[100px]" />

      <div className="container max-w-3xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-sunset flex items-center justify-center shadow-glow-primary">
            <Instagram className="w-9 h-9 text-primary-foreground" />
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Prêt à voyager{" "}
            <span className="text-gradient-sunset">autrement</span> ?
          </h2>

          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Rejoins la communauté cheap_trip_club sur Instagram.
            Astuces quotidiennes, bons plans exclusifs et accès direct à notre plateforme.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://instagram.com/cheap_trip_club"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-sunset font-display font-semibold text-primary-foreground text-lg shadow-glow-primary hover:scale-105 transition-transform duration-300"
            >
              <Instagram className="w-5 h-5" />
              @cheap_trip_club
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <p className="text-muted-foreground/60 text-sm mt-8 font-body">
            +2 000 voyageurs nous font déjà confiance ✈️
          </p>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-24 border-t border-border/40 pt-8">
        <div className="container max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground/50 text-sm font-body">
            © 2026 cheap_trip_club - Tous droits réservés
          </p>
          <p className="text-muted-foreground/50 text-sm font-body">
            Fait avec ☀️ par 3 étudiants passionnés
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
