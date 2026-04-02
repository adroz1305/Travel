import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sixtine",
    location: "France",
    date: "Février 2026",
    rating: 5,
    title: "Je voyage + et je fais de très belles économies.",
    text: "Très heureuse utilisatrice depuis 1 an et demi. J'y fait énormément d'économies notamment sur mes hôtels. J'y prends tous mes billets de train et certains de mes vols car entre les points fidélités et les crédits voyage récupérés, je suis gagnante. À la Toussaint 2025, j'ai pu réaliser l'un de mes rêves à un coût vraiment bas : un vol en montgolfière à Marrakech. 🤗",
  },
  {
    name: "Vaitiare Vanessa",
    location: "France",
    date: "Juin 2025",
    rating: 5,
    title: "Fabuleuse expérience à Albufeira au Portugal !",
    text: "Je remercie toute l'organisation qui œuvre pour nous créer des expériences de vie incroyable ! L'hôtel et son personnel étaient aux petits soins et les lieux formidables. Depuis 5 ans je n'ai jamais regretté !",
  },
  {
    name: "Voyageur Nomade",
    location: "Canada",
    date: "Décembre 2025",
    rating: 5,
    title: "J'ai planifié mon voyage au Maroc de A à Z.",
    text: "J'ai fait de très belles économies ! Tout s'est bien déroulé, ma réservation de voiture, mes 15 nuitées (plusieurs à +50% de rabais) et même une activité dans le désert. Une application qui fait maintenant partie de mon itinéraire de voyage !",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-card/30" />
      <div className="absolute top-10 -left-32 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-10 -right-32 w-72 h-72 rounded-full bg-secondary/5 blur-3xl" />

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-4 block">
            Témoignages
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Ils voyagent{" "}
            <span className="text-gradient-sunset">déjà malin</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            De vrais avis, de vrais voyageurs, de vraies économies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              className="relative p-6 sm:p-8 rounded-3xl bg-muted/50 border border-border/50 backdrop-blur-sm shadow-card flex flex-col"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              {/* Quote icon */}
              <div className="absolute -top-3 right-6 w-10 h-10 rounded-full bg-gradient-sunset flex items-center justify-center shadow-glow-primary">
                <Quote className="w-4 h-4 text-primary-foreground" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Title */}
              <h3 className="font-display text-lg font-bold text-foreground mb-3 leading-snug">
                {t.title}
              </h3>

              {/* Text */}
              <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6">
                {t.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border/40">
                <div className="w-10 h-10 rounded-full bg-gradient-lagoon flex items-center justify-center font-display font-bold text-sm text-primary-foreground">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-display font-semibold text-foreground text-sm">{t.name}</p>
                  <p className="text-muted-foreground text-xs">{t.location} · {t.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
