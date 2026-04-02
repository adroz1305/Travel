import { motion } from "framer-motion";
import backpackImg from "@/assets/travel-backpack.png";
import planeImg from "@/assets/travel-plane.png";
import destinationImg from "@/assets/travel-destination.png";

const features = [
  {
    image: backpackImg,
    title: "Astuces voyage",
    description: "Les vrais tips pour voyager malin sans se ruiner. Vols, hébergements, transports, on partage tout.",
  },
  {
    image: planeImg,
    title: "Réductions massives",
    description: "Notre plateforme te donne accès à des prix que tu ne trouveras nulle part ailleurs. Jusqu'à -70%.",
  },
  {
    image: destinationImg,
    title: "Destinations de rêve",
    description: "Des îles grecques aux rizières de Bali. On te montre que le monde est accessible, même avec un budget étudiant.",
  },
];

const ConceptSection = () => {
  return (
    <section id="concept" className="py-24 sm:py-32 bg-gradient-dark-section relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-20 -left-20 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-20 -right-20 w-80 h-80 rounded-full bg-secondary/5 blur-3xl" />

      <div className="container max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16 sm:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-4 block">
            Notre concept
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Étudiants mais{" "}
            <span className="text-gradient-lagoon">pas limités</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            On a créé cheap_trip_club parce qu'on en avait marre de voir des voyages incroyables
            réservés à ceux qui ont les moyens. Notre mission : rendre l'évasion accessible à tous.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 sm:gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="relative mx-auto mb-6 w-40 h-40 sm:w-48 sm:h-48">
                <div className="absolute inset-0 rounded-full bg-gradient-sunset opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-500" />
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="relative w-full h-full object-contain animate-float"
                  loading="lazy"
                  width={512}
                  height={512}
                  style={{ animationDelay: `${index * 0.8}s` }}
                />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-base">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConceptSection;
