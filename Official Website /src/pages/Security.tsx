import { Shield, Lock, Server, Eye } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

const Security = () => {
  const items = [
    { icon: Shield, title: "SOC 2 Compliant", desc: "Enterprise-grade security controls and annual audits." },
    { icon: Lock, title: "End-to-End Encryption", desc: "All data encrypted in transit and at rest with AES-256." },
    { icon: Server, title: "EU Data Residency", desc: "Data stored within the EU, fully GDPR compliant." },
    { icon: Eye, title: "Privacy by Design", desc: "Secure, encrypted, and compliant — your customers' data is safe." },
  ];

  return (
    <section className="min-h-screen pt-24 md:pt-28 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="max-w-3xl space-y-4">
          <AnimatedSection>
            <span className="text-sm tracking-widest uppercase text-muted-foreground">Security & Privacy</span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-foreground">Your data, our responsibility</h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-muted-foreground text-xl">
              We take security seriously. Figura Labs is built with enterprise-grade security from the ground up.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {items.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.1}>
              <motion.div
                className="flex gap-5 p-8 rounded-lg border border-border bg-card/30 h-full interactive-glow cursor-default"
                whileHover={{ scale: 1.02, y: -3 }}
              >
                <item.icon size={32} className="text-muted-foreground shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <h3 className="text-foreground text-xl text-forced-sm">{item.title}</h3>
                  <p className="text-base text-muted-foreground text-forced-sm">{item.desc}</p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Security;
