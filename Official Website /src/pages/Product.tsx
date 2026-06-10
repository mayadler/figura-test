import { Camera, CheckCircle2, Fingerprint, Layers, LoaderCircle, MessageSquare, RotateCcw, Ruler, Scan } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

const Product = () => {
  const features = [
    { icon: Fingerprint, title: "Figura ID", desc: "Saves customer data for frictionless try-on next time" },
    { icon: Scan, title: "Try-On", desc: "Try on every garment,", highlight: "100% photorealistic" },
    { icon: Ruler, title: "Size / Fit Guide", desc: "Get size and fit guidance with", highlight: "95% accuracy" },
    { icon: Layers, title: "Outfit Building", desc: "Combine garments to build a complete outfit" },
    { icon: MessageSquare, title: "Chatbot", desc: "AI-powered chatbot leveraging store and customer data" },
    { icon: RotateCcw, title: "View All Angles", desc: "See garments from all angles and in different environments" },
  ];
  const widgetVariants = [
    {
      store: "NOIR STUDIO",
      product: "Oversized Blazer",
      price: "€ 189",
      sizes: ["XS", "S", "M"],
      selectedSize: "S",
      cta: "Will this fit me? Find out",
      name: "White Outline",
      desc: "For dark-themed PDPs. Glassmorphism effect. Used by luxury and streetwear retailers.",
      tag: "Premium stores",
      mode: "dark",
    },
    {
      store: "SCANDINAVIAN BASICS",
      product: "Linen Shirt",
      price: "899 kr",
      sizes: ["S", "M", "L", "XL"],
      selectedSize: "M",
      cta: "Your size. Your fit. Instantly.",
      name: "Subtle Light",
      desc: "Blends with minimal Scandinavian aesthetics. Less aggressive, still clear CTA.",
      tag: "Minimal stores",
      mode: "light",
    },
  ];
  const mobileProducts = [
    { name: "Tailored Coat", price: "2 499 kr", image: "/garments/coat.jpeg" },
    { name: "Silk Dress", price: "1 299 kr", image: "/garments/dress.jpeg" },
    { name: "Linen Shirt", price: "899 kr", image: "/garments/shirt.jpeg" },
    { name: "Knit Sweater", price: "1 599 kr", image: "/garments/knit.jpeg" },
    { name: "Leather Jacket", price: "2 899 kr", image: "/garments/jacket.jpeg" },
    { name: "Refined Polo", price: "799 kr", image: "/garments/polo.jpeg" },
  ];
  const noirMobileProducts = [
    { name: "Structured Coat", price: "3 299 kr", image: "/garments/coat.jpeg" },
    { name: "Evening Dress", price: "1 899 kr", image: "/garments/dress.jpeg" },
    { name: "Resort Shirt", price: "1 199 kr", image: "/garments/shirt.jpeg" },
    { name: "Merino Knit", price: "999 kr", image: "/garments/knit.jpeg" },
    { name: "Leather Jacket", price: "4 499 kr", image: "/garments/jacket.jpeg" },
    { name: "Black Polo", price: "1 099 kr", image: "/garments/polo.jpeg" },
  ];
  const mobileVariants = [
    {
      eyebrow: "Variant 1",
      title: "Logo Only",
      desc: "Only the Figura mark slides in when product cards enter view. Ultra minimal.",
      tag: "Recommended",
      store: "MAISON",
      products: mobileProducts,
      badge: "logo",
    },
    {
      eyebrow: "Variant 2",
      title: "Logo + Text",
      desc: "The Figura mark appears with a short try-on and size cue. More informative.",
      tag: "More visible",
      store: "NOIR",
      products: noirMobileProducts,
      badge: "text",
    },
  ];
  const customerSteps = [
    {
      number: "01",
      title: "Upload",
      desc: "The customer opens Figura from the product page and uploads a full-body photo.",
      state: "upload",
    },
    {
      number: "02",
      title: "Loading",
      desc: "Figura analyzes body proportions, garment data, and fit preferences in seconds.",
      state: "loading",
    },
    {
      number: "03",
      title: "Results",
      desc: "The customer gets a clear size recommendation and confidence to buy.",
      state: "results",
    },
  ];

  return (
    <section className="min-h-screen bg-black pt-24 md:pt-28 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Hero */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <AnimatedSection delay={0} direction="left">
              <span className="text-sm tracking-widest uppercase text-muted-foreground">Product</span>
            </AnimatedSection>
            <AnimatedSection delay={0.1} direction="left">
              <h1 className="text-foreground">Built for fashion brands that want to lead</h1>
            </AnimatedSection>
            <AnimatedSection delay={0.2} direction="left">
              <p className="text-muted-foreground text-xl">
                Our cloud based infrastructure integrates seamlessly into your e-commerce stack
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.3} direction="left">
              <div className="flex flex-wrap gap-5 pt-2">
                {[
                  { label: "Uncertainty", value: "Removed" },
                  { label: "Confidence", value: "Increased" },
                  { label: "Decisions", value: "Faster" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 text-base">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="text-primary">→</span>
                    <span className="font-medium text-foreground">{item.value}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Video placeholder */}
          <motion.div
            style={{ perspective: 1200 }}
            initial={{ opacity: 0, scale: 2.5, rotateX: -15, filter: "blur(20px)" }}
            animate={{ opacity: 1, scale: 1, rotateX: 0, filter: "blur(0px)" }}
            transition={{
              delay: 0.4,
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="space-y-3">
              <motion.div
                id="product-video"
                className="relative rounded-xl overflow-hidden border border-border aspect-video bg-card/30 backdrop-blur-sm flex items-center justify-center hover-lift interactive-glow cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="text-center space-y-3">
                  <div className="w-20 h-20 rounded-full border-2 border-primary/30 flex items-center justify-center mx-auto">
                    <div className="w-0 h-0 border-l-[16px] border-l-primary/60 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent ml-1" />
                  </div>
                  <p className="text-sm text-muted-foreground">Video coming soon</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Website install preview */}
        <AnimatedSection className="space-y-6">
          <div className="text-center space-y-3">
            <span className="text-sm tracking-widest uppercase text-muted-foreground">Installed on your store</span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-foreground">
              Built to match the product page it lives in
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {widgetVariants.map((variant) => {
              const isDark = variant.mode === "dark";

              return (
                <motion.article
                  key={variant.name}
                  className="rounded-lg border border-border/50 bg-card/20 p-4 md:p-5 interactive-glow"
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25 }}
                >
                  <div
                    className={
                      isDark
                        ? "rounded-md border border-white/10 bg-[#050505] p-5 shadow-2xl shadow-black/40"
                        : "rounded-md border border-[#ece7df] bg-[#f7f3ec] p-5 shadow-2xl shadow-black/10"
                    }
                  >
                    <p className={isDark ? "mb-1 text-[10px] tracking-[0.16em] text-white/35" : "mb-1 text-[10px] tracking-[0.16em] text-[#999]"}>
                      {variant.store}
                    </p>
                    <p className={isDark ? "text-sm font-semibold text-white" : "text-sm font-semibold text-[#1a1a1a]"}>
                      {variant.product}
                    </p>
                    <p className={isDark ? "mb-4 text-xs text-white/30" : "mb-4 text-xs text-[#999]"}>
                      {variant.price}
                    </p>

                    <div className="mb-4 flex flex-wrap gap-2">
                      {variant.sizes.map((size) => {
                        const selected = size === variant.selectedSize;
                        return (
                          <div
                            key={size}
                            className={
                              isDark
                                ? `flex h-9 min-w-9 items-center justify-center rounded border px-3 text-xs ${selected ? "border-white text-white" : "border-white/15 text-white/40"}`
                                : `flex h-9 min-w-9 items-center justify-center rounded border px-3 text-xs ${selected ? "border-[#1a1a1a] bg-[#1a1a1a] text-white" : "border-[#ded8cf] text-[#555]"}`
                            }
                          >
                            {size}
                          </div>
                        );
                      })}
                    </div>

                    <button
                      className={
                        isDark
                          ? "flex w-full items-center justify-between gap-3 rounded-md border border-white/70 bg-white/5 px-3 py-3 text-left text-white backdrop-blur-sm transition-colors hover:bg-white/10"
                          : "flex w-full items-center justify-between gap-3 rounded-md border border-[#ded8cf] bg-white px-3 py-3 text-left text-[#1a1a1a] shadow-sm transition-colors hover:bg-[#fbfaf7]"
                      }
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          className={
                            isDark
                              ? "flex h-8 w-8 shrink-0 items-center justify-center rounded bg-white/10 text-white"
                              : "flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#1a1a1a] text-white"
                          }
                        >
                          ✦
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold">
                            {variant.cta} →
                          </span>
                          <span className={isDark ? "mt-0.5 block text-[10px] text-white/40" : "mt-0.5 block text-[10px] text-[#999]"}>
                            Try on · Exact size · Outfit builder · 95% accuracy
                          </span>
                        </span>
                      </span>
                      <span className={isDark ? "text-sm text-white" : "text-sm text-[#999]"}>→</span>
                    </button>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div>
                      <h3 className="text-base font-medium text-foreground">{variant.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{variant.desc}</p>
                    </div>
                    <span
                      className={
                        isDark
                          ? "inline-flex rounded-full border border-white/20 px-3 py-1 text-xs text-white/70"
                          : "inline-flex rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs text-primary"
                      }
                    >
                      {variant.tag}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="pt-8 space-y-6">
            <div className="text-center space-y-2">
              <span className="text-sm tracking-widest uppercase text-muted-foreground">Mobile product grid</span>
              <h3 className="text-2xl md:text-4xl font-light tracking-tight text-foreground">
                Two mobile entry points for product listing pages
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mobileVariants.map((variant) => (
                <motion.article
                  key={variant.title}
                  className="rounded-lg border border-border/50 bg-card/20 p-4 md:p-5 interactive-glow"
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="mb-5 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      {variant.eyebrow}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-lg font-medium text-foreground">{variant.title}</h4>
                      <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-white/80">
                        {variant.tag}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{variant.desc}</p>
                  </div>

                  <div className="mx-auto w-[220px] overflow-hidden rounded-[36px] border-[3px] border-[#1a1a1a] bg-[#111] p-0 shadow-2xl shadow-black/40">
                    <div className="relative h-[460px] overflow-hidden rounded-[33px] bg-white">
                      <div className="absolute left-1/2 top-0 z-10 h-5 w-[70px] -translate-x-1/2 rounded-b-xl bg-[#111]" />
                      <div className="flex h-7 items-end justify-between bg-white px-4 pb-1 text-[#1a1a1a]">
                        <span className="text-[9px] font-semibold">9:41</span>
                        <span className="text-[8px]">●●●● BAT</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-[#f0f0f0] bg-white px-3 py-2">
                        <span className="text-[10px] text-[#1a1a1a]">←</span>
                        <span className="font-title text-xs font-semibold tracking-[0.18em] text-[#1a1a1a]">
                          {variant.store}
                        </span>
                        <span className="text-xs text-[#1a1a1a]">⌕ Bag</span>
                      </div>
                      <div className="h-[405px] overflow-hidden p-2">
                        <div className="grid grid-cols-2 gap-2">
                          {variant.products.map((product, index) => (
                            <div key={`${variant.title}-${product.name}`} className="overflow-hidden rounded-[10px] bg-[#f5f4f2]">
                              <div className="relative flex h-[110px] items-center justify-center overflow-hidden bg-[#efece6]">
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/5" />
                                {variant.badge === "logo" ? (
                                  <div className={`absolute bottom-1.5 right-1.5 flex h-[26px] w-[26px] items-center justify-center rounded-full bg-black/90 text-xs text-white backdrop-blur-sm ${index % 3 === 2 ? "translate-x-9 opacity-0" : ""}`}>
                                    ✦
                                  </div>
                                ) : (
                                  <div className={`absolute bottom-1.5 right-1.5 flex items-center gap-1 rounded-full bg-black/90 px-2 py-1 text-white backdrop-blur-sm ${index % 3 === 2 ? "translate-x-20 opacity-0" : ""}`}>
                                    <span className="text-[9px]">✦</span>
                                    <span className="whitespace-nowrap text-[7px] font-semibold">Try on · Size</span>
                                  </div>
                                )}
                              </div>
                              <div className="px-2 pb-2 pt-1.5">
                                <p className="mobile-mockup-brand truncate font-bold uppercase tracking-[0.08em] text-[#aaa]">
                                  {variant.store}
                                </p>
                                <p className="mobile-mockup-name mt-0.5 line-clamp-2 min-h-[18px] font-semibold text-[#1a1a1a]">
                                  {product.name}
                                </p>
                                <p className="mobile-mockup-price mt-0.5 text-[#555]">{product.price}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-center text-xs text-muted-foreground">
                    Badge appears as products enter view and disappears when they pass.
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Customer journey */}
        <AnimatedSection className="space-y-6">
          <div className="text-center space-y-3">
            <span className="text-sm tracking-widest uppercase text-muted-foreground">Customer perspective</span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-foreground">
              Three steps from hesitation to checkout
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {customerSteps.map((step) => (
              <motion.article
                key={step.title}
                className="rounded-lg border border-border/50 bg-card/20 p-4 md:p-5 interactive-glow"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      Step {step.number}
                    </span>
                    <h3 className="mt-2 text-xl font-medium text-foreground">{step.title}</h3>
                  </div>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/60">
                    {step.title}
                  </span>
                </div>

                <div className="mx-auto w-[250px] overflow-hidden rounded-[36px] border-[3px] border-[#1a1a1a] bg-[#111] shadow-2xl shadow-black/40">
                  <div className="relative h-[540px] overflow-hidden rounded-[33px] bg-white">
                    <div className="absolute left-1/2 top-0 z-20 h-5 w-[82px] -translate-x-1/2 rounded-b-xl bg-[#111]" />
                    <div className="flex h-8 items-end justify-between bg-white px-5 pb-1 text-[#1a1a1a]">
                      <span className="text-[10px] font-semibold">9:41</span>
                      <span className="text-[8px]">●●●● BAT</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#f0f0f0] bg-white px-4 py-2">
                      <span className="text-xs text-[#1a1a1a]">←</span>
                      <span className="font-title text-sm font-semibold tracking-[0.18em] text-[#1a1a1a]">MAISON</span>
                      <span className="text-xs text-[#1a1a1a]">⌕ Bag</span>
                    </div>

                    <div className="relative h-[154px] overflow-hidden bg-[#efece6]">
                      <img src="/garments/coat.jpeg" alt="Tailored coat" className="h-full w-full object-cover object-top" />
                      <span className="absolute left-3 top-3 rounded-md bg-[#1a1a1a] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.12em] text-white">
                        New in
                      </span>
                    </div>
                    <div className="px-5 py-3 text-[#1a1a1a]">
                      <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#999]">Maison</div>
                      <div className="font-title text-base">Tailored Coat</div>
                      <div className="text-sm font-semibold">2 499 kr</div>
                    </div>
                    <div className="px-5 pb-3">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#1a1a1a]">Select size</span>
                        <span className="text-[10px] text-[#999]">Size guide</span>
                      </div>
                      <div className="flex gap-2">
                        {["XS", "S", "M", "L"].map((size) => (
                          <div key={size} className={`flex h-8 w-8 items-center justify-center rounded-lg border text-[10px] ${size === "M" ? "border-[#1a1a1a] bg-[#1a1a1a] text-white" : "border-[#e0e0e0] text-[#555]"}`}>
                            {size}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mx-5 mb-3 flex items-center justify-between rounded-xl bg-black px-3 py-3 text-white">
                      <span className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-black">✦</span>
                        <span>
                          <span className="block text-[11px] font-semibold">Will this fit me?</span>
                          <span className="block text-[8px] text-white/45">Try on · Exact size · 95% accuracy</span>
                        </span>
                      </span>
                      <span className="text-sm">→</span>
                    </div>

                    <div className="absolute inset-0 flex flex-col justify-end rounded-[33px] bg-black/55 backdrop-blur-[3px]">
                      <div className="h-[72%] overflow-hidden rounded-t-[26px] bg-[#080808] text-white">
                        <div className="flex justify-center pt-3">
                          <div className="h-1 w-8 rounded-full bg-white/10" />
                        </div>
                        <div className="flex items-center justify-between px-5 pt-3">
                          <span className="font-title text-base tracking-[0.08em]">Figura</span>
                          <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/25">{step.number} / 03</span>
                        </div>
                        <div className="flex gap-1 px-5 pt-3">
                          {[0, 1, 2].map((index) => (
                            <div
                              key={index}
                              className={`h-0.5 flex-1 rounded-full ${index < Number(step.number) ? "bg-white" : "bg-white/10"}`}
                            />
                          ))}
                        </div>

                        <div className="flex h-[calc(100%-66px)] flex-col px-5 pb-5 pt-4">
                          {step.state === "upload" && (
                            <>
                              <div className="mb-3">
                                <div className="font-title text-xl font-semibold leading-tight">Upload your photo</div>
                                <div className="mt-1 text-[10px] leading-4 text-white/35">A clear full-body photo is enough to start your fit profile.</div>
                              </div>
                              <div className="relative mb-3 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.03]">
                                <span className="absolute right-3 top-3 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.08em] text-white/40">
                                  One time
                                </span>
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-lg shadow-white/10">
                                  <Camera size={22} />
                                </div>
                                <div className="mt-3 text-sm font-semibold">Choose photo</div>
                                <div className="mt-1 text-center text-[10px] text-white/35">Camera roll or take a new one</div>
                              </div>
                              <div className="grid grid-cols-3 gap-1.5">
                                {["Full body", "Alone", "Clear light"].map((tip) => (
                                  <div key={tip} className="rounded-lg border border-white/5 bg-white/[0.03] px-2 py-2">
                                    <div className="text-[8px] font-bold uppercase tracking-[0.08em] text-white/40">{tip}</div>
                                  </div>
                                ))}
                              </div>
                            </>
                          )}

                          {step.state === "loading" && (
                            <div className="flex flex-1 flex-col items-center justify-center text-center">
                              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                                <LoaderCircle size={42} className="animate-spin text-white" />
                                <span className="absolute text-[10px] font-semibold text-white/40">68%</span>
                              </div>
                              <div className="mt-6 font-title text-xl font-semibold">Building your fit</div>
                              <div className="mt-2 max-w-[180px] text-[10px] leading-4 text-white/35">
                                Matching your proportions with garment measurements and brand fit data.
                              </div>
                              <div className="mt-6 w-full space-y-2">
                                {["Body profile", "Garment shape", "Size confidence"].map((item, index) => (
                                  <div key={item} className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2">
                                    <span className="text-[10px] text-white/50">{item}</span>
                                    {index < 2 ? <CheckCircle2 size={13} className="text-white/70" /> : <LoaderCircle size={13} className="animate-spin text-white/35" />}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {step.state === "results" && (
                            <div className="flex flex-1 flex-col">
                              <div className="mb-4">
                                <div className="font-title text-xl font-semibold leading-tight">Your best fit is M</div>
                                <div className="mt-1 text-[10px] leading-4 text-white/35">Size M gives the cleanest shoulder and sleeve fit for this coat.</div>
                              </div>
                              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-2xl font-semibold text-black">M</div>
                                <div className="mt-3 text-sm font-semibold">95% confidence</div>
                                <div className="mt-1 text-[10px] text-white/35">Recommended based on your Figura profile</div>
                              </div>
                              <div className="mt-3 grid grid-cols-2 gap-2">
                                <div className="rounded-xl bg-white/[0.04] px-3 py-3">
                                  <div className="text-[8px] uppercase tracking-[0.12em] text-white/30">Shoulders</div>
                                  <div className="mt-1 text-[11px] font-semibold">Clean fit</div>
                                </div>
                                <div className="rounded-xl bg-white/[0.04] px-3 py-3">
                                  <div className="text-[8px] uppercase tracking-[0.12em] text-white/30">Length</div>
                                  <div className="mt-1 text-[11px] font-semibold">True to size</div>
                                </div>
                              </div>
                              <button className="mt-auto rounded-xl bg-white px-4 py-3 text-[12px] font-semibold text-black">
                                Add recommended size
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 text-forced-sm">
                  <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </AnimatedSection>

        {/* Features */}
        <div className="space-y-5">
          {/* Core features grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {features.map((feature, i) => (
              <AnimatedSection key={feature.title} delay={i * 0.08}>
                <motion.div
                  className="rounded-lg border border-border/40 px-5 py-4 bg-card/20 backdrop-blur-sm hover:border-primary/30 hover:bg-card/40 transition-all duration-300 flex items-start gap-4 h-full interactive-glow cursor-pointer text-forced-sm"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <feature.icon size={22} className="text-primary/70 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-sm font-medium text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-snug mt-0.5">
                      {feature.desc}
                      {feature.highlight && (
                        <> <span className="text-primary font-medium">{feature.highlight}</span></>
                      )}
                    </p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {/* Punchline */}
          <AnimatedSection delay={0.2}>
            <div className="flex justify-center pt-2">
              <motion.div
                className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-border/40 bg-card/20 px-6 py-3 text-center backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-sm text-muted-foreground">All within seconds, from one</span>
                <span className="text-sm font-medium text-foreground">full-body photo</span>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Product;
