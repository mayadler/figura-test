import { Check, X } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import AnimatedCounter from "@/components/AnimatedCounter";

const WhyUs = () => {
  const stats = [
    { value: "60%", label: "Fewer returns" },
    { value: "70%", label: "Higher conversion" },
    { value: "35%+", label: "Increased AOV" },
    { value: "6x", label: "Engagement boost" },
  ];

  const customerPainPoints = [
    "How it fits",
    "What size to choose",
    "How it looks on them",
  ];

  const currentForCustomers = [
    "High friction",
    "Limited to a few products",
    "Unrealistic experience",
    "Long loading times",
  ];

  const currentForYou = [
    "Expensive to implement",
    "Takes months to deploy",
    "Manual product setup",
    "Influences only a fraction of purchase decisions",
    "Barely impacts revenue",
  ];

  const coreFeatures = [
    "100% photorealistic try-on",
    "Size recommendation & fit prediction with 95% accuracy",
    "Outfit building",
    "Personal AI assistant leveraging customer data",
  ];

  const withUsForCustomers = [
    "All in a single popup, from one full-body image, in seconds",
    "Available on all products",
  ];

  const withUsForYou = [
    "One-script integration",
    "API-based deployment within hours",
    "Full catalog coverage",
    "No per-product configuration required",
  ];

  return (
    <section className="min-h-screen pt-24 md:pt-28 px-4 md:px-8 pb-16">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Hero */}
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <AnimatedSection>
            <span className="text-sm tracking-widest uppercase text-muted-foreground">Why Us</span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-foreground">Maximize revenue, confidence across catalog</h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div className="max-w-2xl mx-auto p-6 rounded-xl border border-border/60 bg-card/20 backdrop-blur-sm space-y-4">
              <p className="text-muted-foreground text-base leading-relaxed">
                Browsing without buying is killing growth. All because indecision and uncertainty rule the online shopping experience.
              </p>
              <p className="text-muted-foreground text-base">
                But if we can turn that into <span className="text-muted-foreground lowercase">confidence store-wide:</span>
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "↗", text: "conversion compounds" },
                  { icon: "↓", text: "returns decrease" },
                  { icon: "↑", text: "loyalty strengthens" },
                  { icon: "◆", text: "store preference forms" },
                ].map((item, i) => (
                  <motion.div
                    key={item.text}
                    className="flex items-center gap-2 px-4 py-3 rounded-md bg-primary/10 border border-primary/15 interactive-glow cursor-default"
                    whileHover={{ scale: 1.05 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  >
                    <span className="text-primary text-base">{item.icon}</span>
                    <span className="text-sm text-foreground tracking-wide">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Bridge text */}
        <AnimatedSection>
          <p className="text-center text-base italic text-muted-foreground">
            Get ahead before your competitors do
          </p>
        </AnimatedSection>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.1}>
              <motion.div
                className="text-center py-3 px-3 rounded-md border border-border bg-card/30 interactive-glow cursor-default"
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <AnimatedCounter value={stat.value} className="text-2xl font-light text-foreground" />
                <div className="text-forced-sm text-muted-foreground mt-0.5">{stat.label}</div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Problem */}
        <AnimatedSection>
          <div className="text-center space-y-4">
            <div className="space-y-2">
              <span className="text-sm tracking-widest uppercase text-muted-foreground">The Problem</span>
              <h2 className="text-foreground font-light">Customers hesitate because they don't know:</h2>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {customerPainPoints.map((point, i) => (
                <motion.div
                  key={point}
                  className="flex items-center gap-3 px-5 py-3 rounded-full border border-border bg-card/30 interactive-glow cursor-default"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                >
                  <X size={16} className="text-destructive shrink-0" />
                  <span className="text-base text-foreground font-light">{point}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Comparison */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Current Solutions */}
          <AnimatedSection direction="left">
            <motion.div
              className="space-y-5 p-8 rounded-xl border border-border bg-card/20 h-full interactive-glow"
              whileHover={{ borderColor: "hsl(var(--border))" }}
            >
              <div className="space-y-1">
                <span className="text-xs tracking-widest uppercase text-destructive/80">Current solutions</span>
                <h3 className="text-foreground font-light">Fall short on every front</h3>
              </div>
              <div className="space-y-4">
                <div className="space-y-2.5">
                  <p className="text-xs tracking-widest uppercase text-muted-foreground">For Your Customers</p>
                  {currentForCustomers.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <X size={16} className="text-destructive mt-0.5 shrink-0" />
                      <span className="text-sm text-muted-foreground font-light">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="h-px bg-border" />
                <div className="space-y-2.5">
                  <p className="text-xs tracking-widest uppercase text-muted-foreground">For You</p>
                  {currentForYou.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <X size={16} className="text-destructive mt-0.5 shrink-0" />
                      <span className="text-sm text-muted-foreground font-light">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatedSection>

          {/* With Us */}
          <AnimatedSection direction="right" delay={0.15}>
            <motion.div
              className="space-y-5 p-8 rounded-xl border border-primary/30 bg-primary/5 h-full interactive-glow"
              whileHover={{ borderColor: "hsl(var(--primary) / 0.5)" }}
            >
              <div className="space-y-1">
                <span className="text-xs tracking-widest uppercase text-primary">With Figura</span>
                <h3 className="text-foreground font-light">Store-wide revenue layer influencing every purchase decision</h3>
              </div>
              <div className="space-y-4">
                <div className="space-y-2.5">
                  <p className="text-xs tracking-widest uppercase text-muted-foreground">For Your Customers</p>
                  {coreFeatures.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <Check size={16} className="text-primary mt-0.5 shrink-0" />
                      <span className="text-sm text-foreground font-light">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-lg border border-primary/20 bg-background/50 space-y-2.5">
                  {withUsForCustomers.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="text-sm text-foreground font-light">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="h-px bg-border" />
                <div className="space-y-2.5">
                  <p className="text-xs tracking-widest uppercase text-muted-foreground">For You</p>
                  {withUsForYou.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <Check size={16} className="text-primary mt-0.5 shrink-0" />
                      <span className="text-sm text-foreground font-light">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
