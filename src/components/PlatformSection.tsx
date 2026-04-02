import { motion } from "framer-motion";
import { Percent, Globe, Shield, Zap } from "lucide-react";

const benefits = [
  {
    icon: Percent,
    title: "Jusqu'à -70%",
    description: "Des réductions négociées en direct avec les prestataires.",
  },
  {
    icon: Globe,
    title: "100+ destinations",
    description: "Europe, Asie, Afrique, le monde entier à portée de clic.",
  },
  {
    icon: Shield,
    title: "100% fiable",
    description: "Partenaires vérifiés, paiement sécurisé, 0 mauvaise surprise.",
  },
  {
    icon: Zap,
    title: "Réservation express",
    description: "Trouve et réserve ton voyage en moins de 5 minutes.",
  },
];

const PlatformSection = () => {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-card/50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-secondary font-body text-sm font-medium tracking-widest uppercase mb-4 block">
              Notre plateforme
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold mb-6 leading-tight">
              Des voyages à prix{" "}
              <span className="text-gradient-sunset">cassé</span>,{" "}
              <br className="hidden sm:block" />
              pour de vrai.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              On ne partage pas juste du contenu. On partage aussi une plateforme
              déjà disponible qui te permet d'accéder à des réductions colossales
              sur les vols, hôtels et activités. Le tout sélectionné et vérifié
              par notre équipe.
            </p>
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-muted border border-border">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse-glow" />
              <span className="text-foreground font-body text-sm font-medium">
                Plateforme déjà disponible
              </span>
            </div>
          </motion.div>

          {/* Right grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="p-6 rounded-2xl bg-muted/60 border border-border/60 backdrop-blur-sm hover:border-primary/30 transition-colors duration-300 shadow-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-sunset flex items-center justify-center mb-4">
                  <benefit.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformSection;
