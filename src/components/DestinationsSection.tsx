import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import santorini from "@/assets/destination-santorini.jpg";
import bali from "@/assets/destination-bali.jpg";
import marrakech from "@/assets/destination-marrakech.jpg";

const destinations = [
  {
    image: santorini,
    name: "Santorin",
    country: "Grèce",
    price: "à partir de 189€",
    tag: "Best-seller",
  },
  {
    image: bali,
    name: "Bali",
    country: "Indonésie",
    price: "à partir de 420€",
    tag: "Coup de cœur",
  },
  {
    image: marrakech,
    name: "Marrakech",
    country: "Maroc",
    price: "à partir de 89€",
    tag: "Budget friendly",
  },
];

const DestinationsSection = () => {
  return (
    <section className="py-24 sm:py-32 bg-gradient-dark-section relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-secondary/5 blur-3xl" />

      <div className="container max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-4 block">
            Destinations
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Liberté {">"}{" "}
            <span className="text-gradient-sunset">routine</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Des destinations triées sur le volet. Du rêve accessible, sans compromis.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.name}
              className="group relative rounded-3xl overflow-hidden aspect-[3/4] cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <img
                src={dest.image}
                alt={`${dest.name}, ${dest.country}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
                width={640}
                height={640}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

              {/* Tag */}
              <div className="absolute top-5 left-5">
                <span className="px-3 py-1.5 rounded-full bg-primary/90 text-primary-foreground text-xs font-body font-semibold backdrop-blur-sm">
                  {dest.tag}
                </span>
              </div>

              {/* Info */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-1.5 text-sand text-sm mb-2">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{dest.country}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-1">
                  {dest.name}
                </h3>
                <p className="text-accent text-sm font-medium font-body">
                  {dest.price}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
