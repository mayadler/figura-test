import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";

const mainLinks = [
  { label: "Our Foundation", path: "/" },
  { label: "Product", path: "/product" },
  { label: "Why Us", path: "/why-us" },
  { label: "Security & Privacy", path: "/security" },
];

const Navigation = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="flex items-center justify-between px-6 h-20">
        <Link to="/" className="font-title flex items-center gap-2.5 text-foreground font-medium text-2xl tracking-tight">
          <img src={logo} alt="Figura" className="h-9 w-9" />
          Figura
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1.5">
          {mainLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "relative px-4 py-2 text-base rounded-md transition-colors duration-200",
                location.pathname === link.path
                  ? "text-foreground bg-muted"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              {link.label}
              {location.pathname === link.path && (
                <motion.div
                  className="absolute bottom-0 left-2 right-2 h-[2px] bg-primary rounded-full"
                  layoutId="nav-underline"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          <Link to="/contact">
            <Button size="default" className="h-10 rounded-full border border-white/80 bg-black px-5 text-base font-normal text-white hover:bg-white hover:text-black">
              Try for Free
              <ArrowRight size={18} className="ml-1.5" />
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
          className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl px-8 py-5 space-y-1.5 overflow-hidden"
        >
          {mainLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "block px-4 py-2.5 text-base rounded-md transition-colors",
                location.pathname === link.path
                  ? "text-foreground bg-muted"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-2">
            <Link to="/contact" onClick={() => setMobileOpen(false)}>
              <Button size="default" className="w-full rounded-full border border-white/80 bg-black text-base font-normal text-white hover:bg-white hover:text-black">
                Try for Free
                <ArrowRight size={18} className="ml-1.5" />
              </Button>
            </Link>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;
