import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Instagram, Menu, X } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Concept", href: "#concept" },
    { label: "Plateforme", href: "#plateforme" },
    { label: "Destinations", href: "#destinations" },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border/40" : ""
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container max-w-6xl mx-auto px-6 flex items-center justify-between h-16 sm:h-18">
        <a href="#" className="font-display text-xl font-bold text-foreground">
          Cheap <span className="text-gradient-sunset">Trip</span> Club
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-body font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://instagram.com/cheap_trip_club"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-sunset text-primary-foreground font-display font-semibold text-sm hover:scale-105 transition-transform"
          >
            <Instagram className="w-4 h-4" />
            Instagram
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border/40 px-6 py-6 flex flex-col gap-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-foreground font-body text-lg font-medium"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://instagram.com/cheap_trip_club"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-sunset text-primary-foreground font-display font-semibold text-base w-fit"
          >
            <Instagram className="w-4 h-4" />
            Instagram
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
