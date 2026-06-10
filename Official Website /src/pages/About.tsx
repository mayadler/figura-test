import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Smartphone,
  Settings,
  Zap,
  BarChart3,
  ShieldCheck,
  User,
  Award,
  Brain,
  Palette,
  Rocket,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const About = () => {
  const faqs = [
    {
      icon: Smartphone,
      q: "How does it work in practice?",
      a: (
        <div className="space-y-3">
          <p>Customers upload a single full-body photo and instantly gain access to:</p>
          <ul className="space-y-2 list-none">
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span><span className="text-primary font-medium">100% photorealistic</span> virtual try-on for every garment</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span>Accurate size and fit guidance across the full catalog</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span>Outfit building and cross-product suggestions</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span>AI-powered personal assistant leveraging their own data</span></li>
          </ul>
          <p>All features are available within seconds, removing guesswork and enabling faster, more confident purchase decisions.</p>
        </div>
      ),
    },
    {
      icon: Settings,
      q: "Do we need to configure each product manually?",
      a: (
        <p>No. Figura works across your entire catalog automatically, with no per-product setup required. Whether you have hundreds or thousands of items, deployment is seamless.</p>
      ),
    },
    {
      icon: Zap,
      q: "How long does implementation take?",
      a: (
        <div className="space-y-3">
          <p>Integration is fast and flexible:</p>
          <ul className="space-y-2 list-none">
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span>API or widget-based setup</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span>One-script integration</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span>Typically live within hours or a few days</span></li>
          </ul>
          <p>No IT bottlenecks, no long development cycles — get ROI faster.</p>
        </div>
      ),
    },
    {
      icon: BarChart3,
      q: "What impact will it have on KPIs?",
      a: (
        <div className="space-y-3">
          <p>Figura transforms fashion e-commerce performance on multiple levels:</p>
          <ul className="space-y-2 list-none">
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span><span className="font-medium text-foreground">Conversion Rate (CVR):</span> Photorealistic try-on and size/fit guidance increase checkout likelihood.</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span><span className="font-medium text-foreground">Average Order Value (AOV):</span> Outfit building and product recommendations boost basket size.</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span><span className="font-medium text-foreground">Return Rate Reduction:</span> Accurate fit predictions reduce returns, protecting margins.</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span><span className="font-medium text-foreground">Repeat Session Usage Rate:</span> Stored preferences via Figura ID encourage repeat visits and habitual engagement.</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span><span className="font-medium text-foreground">Engagement Metrics:</span> Try-on, outfit building, and AI interactions increase time on site and product interaction.</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span><span className="font-medium text-foreground">Customer Confidence & Loyalty:</span> Removing uncertainty accelerates decisions, reduces hesitation, and improves lifetime value.</span></li>
          </ul>
          <p className="text-primary font-medium">Bottom line: Every interaction drives measurable revenue growth, cross-selling, and retention across your full catalog.</p>
        </div>
      ),
    },
    {
      icon: ShieldCheck,
      q: "Is the solution secure and GDPR-compliant?",
      a: (
        <div className="space-y-3">
          <p>Absolutely. Figura:</p>
          <ul className="space-y-2 list-none">
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✓</span><span>Handles all customer data securely</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✓</span><span>Fully complies with GDPR and privacy regulations</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✓</span><span>Uses data exclusively to enhance the shopping experience</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✓</span><span>Ensures trust while delivering advanced personalization</span></li>
          </ul>
        </div>
      ),
    },
    {
      icon: User,
      q: "What does the end customer need to do?",
      a: (
        <p>Just one full-body photo. No scanning, measuring tapes, or extra devices. Customers get instant try-on, size guidance, and outfit recommendations with minimal effort, reducing friction and increasing satisfaction.</p>
      ),
    },
    {
      icon: Award,
      q: "How do you stand out from other try-on or sizing solutions?",
      a: (
        <div className="space-y-3">
          <p>Most solutions are:</p>
          <ul className="space-y-2 list-none">
            <li className="flex items-start gap-2"><span className="text-muted-foreground mt-0.5">•</span><span>Isolated features for a few products</span></li>
            <li className="flex items-start gap-2"><span className="text-muted-foreground mt-0.5">•</span><span>Slow and manual to implement</span></li>
            <li className="flex items-start gap-2"><span className="text-muted-foreground mt-0.5">•</span><span>Limited in realism and engagement</span></li>
          </ul>
          <p>Figura combines multiple capabilities — virtual try-on, size/fit guidance, outfit building, and AI assistant — across your full catalog, delivering real commercial impact and measurable ROI.</p>
        </div>
      ),
    },
    {
      icon: Brain,
      q: "Why does this work from a customer psychology perspective?",
      a: (
        <div className="space-y-3">
          <p>Customers hesitate when unsure about fit or appearance. By removing uncertainty:</p>
          <ul className="space-y-2 list-none">
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span>Confidence increases, leading to faster decisions</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span>Returns drop, protecting margins</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span><span>Customer loyalty grows through positive, repeatable experiences</span></li>
          </ul>
          <p>Our solution directly addresses hesitation at the moment of decision, turning friction into engagement and boosting overall revenue.</p>
        </div>
      ),
    },
    {
      icon: Palette,
      q: "Can it be customized to our brand and design?",
      a: (
        <div className="space-y-3">
          <p>Yes. Figura automatically adapts to your website and branding:</p>
          <ul className="space-y-2 list-none">
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✓</span><span>Seamless UI integration with your site</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✓</span><span>Customizable popup look and feel</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✓</span><span>Maintains your brand identity while delivering advanced functionality</span></li>
          </ul>
        </div>
      ),
    },
    {
      icon: Rocket,
      q: "How can we test the solution?",
      a: (
        <div className="space-y-3">
          <p>We offer risk-free pilot programs so you can:</p>
          <ul className="space-y-2 list-none">
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✓</span><span>Measure real revenue and engagement impact</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✓</span><span>See conversion lift, return reduction, and AOV growth firsthand</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✓</span><span>Evaluate repeat session usage and customer behavior changes</span></li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">✓</span><span>Decide on full deployment only after quantifiable results</span></li>
          </ul>
        </div>
      ),
    },
  ];

  return (
    <section className="min-h-screen pt-24 md:pt-28 px-4 md:px-8 pb-16">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="space-y-4">
          <AnimatedSection>
            <span className="text-sm tracking-widest uppercase text-muted-foreground">FAQ</span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-foreground">Everything you need to know</h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-muted-foreground text-xl max-w-3xl">
              Common questions from fashion brands evaluating Figura. Can't find what you're looking for? Get in touch.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((faq, i) => (
            <AnimatedSection key={i} delay={i * 0.06}>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem
                  value={`faq-${i}`}
                  className="border border-border/40 rounded-lg px-6 bg-card/20 backdrop-blur-sm data-[state=open]:border-primary/20 data-[state=open]:bg-card/40 transition-colors"
                >
                  <AccordionTrigger className="text-base text-foreground hover:no-underline gap-3 py-5 text-left">
                    <div className="flex items-center gap-4 text-left">
                      <faq.icon size={22} className="text-primary/70 shrink-0" />
                      <span className="text-left">{faq.q}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection>
          <div className="flex flex-col items-center text-center space-y-5 pt-4">
            <p className="text-muted-foreground text-base">
              Ready to see the impact on your store?
            </p>
            <div className="flex items-center gap-4">
              <Button size="lg" className="font-normal rounded-full px-10 text-lg h-14">
                Book a Demo
                <ArrowRight size={18} className="ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="font-normal rounded-full px-10 text-lg h-14">
                See it in Action
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;
