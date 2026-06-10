import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, ChevronDown, Linkedin } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

const countryCodes = [
  { code: "+46", country: "SE", flag: "🇸🇪" },
  { code: "+1", country: "US", flag: "🇺🇸" },
  { code: "+44", country: "GB", flag: "🇬🇧" },
  { code: "+49", country: "DE", flag: "🇩🇪" },
  { code: "+33", country: "FR", flag: "🇫🇷" },
  { code: "+39", country: "IT", flag: "🇮🇹" },
  { code: "+34", country: "ES", flag: "🇪🇸" },
  { code: "+31", country: "NL", flag: "🇳🇱" },
  { code: "+47", country: "NO", flag: "🇳🇴" },
  { code: "+45", country: "DK", flag: "🇩🇰" },
  { code: "+358", country: "FI", flag: "🇫🇮" },
  { code: "+41", country: "CH", flag: "🇨🇭" },
  { code: "+43", country: "AT", flag: "🇦🇹" },
  { code: "+32", country: "BE", flag: "🇧🇪" },
  { code: "+351", country: "PT", flag: "🇵🇹" },
  { code: "+48", country: "PL", flag: "🇵🇱" },
  { code: "+353", country: "IE", flag: "🇮🇪" },
  { code: "+61", country: "AU", flag: "🇦🇺" },
  { code: "+81", country: "JP", flag: "🇯🇵" },
  { code: "+82", country: "KR", flag: "🇰🇷" },
  { code: "+86", country: "CN", flag: "🇨🇳" },
  { code: "+91", country: "IN", flag: "🇮🇳" },
  { code: "+55", country: "BR", flag: "🇧🇷" },
  { code: "+52", country: "MX", flag: "🇲🇽" },
  { code: "+971", country: "AE", flag: "🇦🇪" },
  { code: "+966", country: "SA", flag: "🇸🇦" },
  { code: "+65", country: "SG", flag: "🇸🇬" },
  { code: "+852", country: "HK", flag: "🇭🇰" },
];

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", company: "", role: "", phone: "", message: "" });
  const [countryCode, setCountryCode] = useState(countryCodes[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message || !form.company || !form.role || !form.phone) {
      toast({ title: "All fields are required", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      const id = crypto.randomUUID();
      const fullPhone = `${countryCode.code} ${form.phone}`;
      
      // Save to database
      await supabase.from("contact_submissions").insert({
        id,
        name: form.name,
        email: form.email,
        company: form.company,
        role: form.role,
        phone: fullPhone,
        message: form.message,
      });

      // Send notification email
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: { ...form, phone: fullPhone },
      });
      if (error) throw error;
      toast({ title: "Message sent", description: "We'll get back to you soon." });
      setForm({ name: "", email: "", company: "", role: "", phone: "", message: "" });
    } catch (err) {
      console.error(err);
      toast({ title: "Something went wrong", description: "Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen pt-24 md:pt-28 px-4 md:px-8 pb-16">
      <div className="max-w-3xl mx-auto space-y-10">
        {/* Header */}
        <div className="space-y-5">
          <AnimatedSection>
            <span className="text-sm tracking-widest uppercase text-muted-foreground">Book a Demo</span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-foreground leading-tight">
              The future of fashion e‑commerce isn't features
              <br />
              <span className="text-primary">It's owning the decision moment</span>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-base italic text-muted-foreground">
              We're onboarding a limited number of brands.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.25}>
            <div className="flex flex-wrap gap-5 pt-1">
              {["No cost", "Fast setup", "Measurable results"].map((item, i) => (
                <motion.div
                  key={item}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                >
                  <span className="text-primary text-base">✓</span>
                  <span className="text-base text-muted-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Form */}
        <AnimatedSection delay={0.3} distance={30}>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground uppercase tracking-wide">Full Name *</label>
                <Input
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-card/20 border-border/50 h-12 text-base"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground uppercase tracking-wide">Email *</label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="bg-card/20 border-border/50 h-12 text-base"
                  required
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground uppercase tracking-wide">Company Name *</label>
                <Input
                  placeholder="Your company"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="bg-card/20 border-border/50 h-12 text-base"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground uppercase tracking-wide">Role *</label>
                <Input
                  placeholder="Your role"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="bg-card/20 border-border/50 h-12 text-base"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground uppercase tracking-wide">Phone *</label>
              <div className="flex gap-2">
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-1.5 h-12 px-3 rounded-md border border-border/50 bg-card/20 text-base text-foreground hover:bg-card/40 transition-colors min-w-[100px]"
                  >
                    <span>{countryCode.flag}</span>
                    <span className="text-sm">{countryCode.code}</span>
                    <ChevronDown size={14} className="text-muted-foreground" />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute z-50 top-full mt-1 left-0 w-56 max-h-60 overflow-y-auto rounded-md border border-border bg-background shadow-lg">
                      {countryCodes.map((cc) => (
                        <button
                          key={cc.code + cc.country}
                          type="button"
                          onClick={() => { setCountryCode(cc); setDropdownOpen(false); }}
                          className="flex items-center gap-3 w-full px-3 py-2 text-sm text-foreground hover:bg-accent transition-colors text-left"
                        >
                          <span>{cc.flag}</span>
                          <span className="text-muted-foreground">{cc.country}</span>
                          <span>{cc.code}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <Input
                  type="tel"
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="bg-card/20 border-border/50 h-12 text-base flex-1"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground uppercase tracking-wide">Message *</label>
              <Textarea
                placeholder="Tell us about your needs..."
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="bg-card/20 border-border/50 resize-none text-base"
                required
              />
            </div>
            <div className="flex items-center gap-4">
              <Button type="submit" size="lg" className="font-normal rounded-full px-10 text-lg h-14" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
                <ArrowRight size={18} className="ml-2" />
              </Button>
              <a href="https://se.linkedin.com/in/jay-singh-6813a1286" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <Linkedin size={24} />
              </a>
            </div>
          </form>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Contact;
