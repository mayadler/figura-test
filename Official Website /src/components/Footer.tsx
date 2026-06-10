import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, Linkedin } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Footer = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast({ title: "All fields are required", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      const id = crypto.randomUUID();

      // Save to database
      await supabase.from("contact_submissions").insert({
        id,
        name: form.name,
        email: form.email,
        message: form.message,
      });

      // Send notification email
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: form,
      });
      if (error) throw error;
      toast({ title: "Message sent", description: "We'll get back to you soon." });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      toast({ title: "Something went wrong", description: "Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const navLinks = [
    { label: "Our Foundation", path: "/" },
    { label: "Product", path: "/product" },
    { label: "Why Us", path: "/why-us" },
    { label: "Security & Privacy", path: "/security" },
    { label: "FAQ", path: "/about" },
    { label: "Blog", path: "/blog" },
  ];

  return (
    <footer className="border-t border-white/70 bg-black" style={{ fontSize: '14px' }}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14 space-y-12">
        <div className="mx-auto max-w-xl space-y-4 text-center">
          <h3 className="text-sm tracking-widest uppercase text-muted-foreground">Get in touch</h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="text-base bg-background/50 border-border/50 h-11" />
            <Input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="text-base bg-background/50 border-border/50 h-11" />
            <Textarea placeholder="Message" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="text-base bg-background/50 border-border/50 resize-none" />
            <Button type="submit" size="default" className="text-base font-normal w-full" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>

        <div className="space-y-5 text-center">
          <div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} className="text-base text-muted-foreground hover:text-foreground transition-colors text-forced-sm">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex justify-center pt-1">
            <Link to="/contact">
              <Button size="default" className="text-base font-normal rounded-full px-8">
                Book a demo
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="border-t border-border/30 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Figura Labs. All rights reserved.</p>
          <a href="https://www.linkedin.com/company/figuralabs/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
