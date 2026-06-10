import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";


const heroChildren = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.15 + i * 0.15,
      duration: 0.8,
      ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
    },
  }),
};

const Index = () => {
  const brandNames = [
    "Arket",
    "Weekday",
    "Na-Kd",
    "Zara",
    "Cos",
    "& Other Stories",
    "Totême",
    "Acne Studios",
    "Filippa K",
  ];
  const marqueeBrands = [...brandNames, ...brandNames];
  const impactStats = [
    { value: "60%", label: "Fewer returns" },
    { value: "6×", label: "Engagement boost" },
    { value: "70%", label: "Higher conversion" },
  ];
  const customerReviews = [
    {
      quote:
        "Figura gives shoppers the confidence they need before checkout. The guidance feels natural, polished, and easy to trust.",
      name: "Merchandising Lead",
      company: "Nordic fashion retailer",
    },
    {
      quote:
        "The experience fits into the store beautifully. Customers get a clear answer, and our team gets fewer size-related support questions.",
      name: "E-commerce Director",
      company: "Contemporary apparel brand",
    },
    {
      quote:
        "It turns sizing from a point of hesitation into a moment of reassurance. That is exactly what we needed on product pages.",
      name: "Growth Manager",
      company: "European womenswear label",
    },
  ];

  return (
    <div className="min-h-screen relative bg-black isolate">
      <section className="relative w-full text-center mb-0 overflow-hidden bg-black">
        <div className="relative min-h-[620px] lg:min-h-[660px] w-full flex items-center justify-center overflow-hidden px-4 md:px-8 pt-28 md:pt-32 pb-12">
          <img
            src="/black-liquid-waves-premium.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-x-0 top-20 bottom-20 h-[calc(100%-10rem)] w-full object-cover z-0"
          />
          {/* Base darkening */}
          <div className="absolute inset-x-0 top-20 bottom-20 bg-black/35 z-0" />
          {/* Fade out to page background as you scroll down */}
          <div className="absolute inset-x-0 bottom-20 h-2/3 z-0 pointer-events-none bg-gradient-to-b from-transparent via-background/55 to-background" />

          <div className="relative z-10 max-w-7xl mx-auto space-y-6">
            <motion.p
              className="text-muted-foreground text-sm sm:text-base font-light tracking-[0.18em] uppercase"
              custom={0}
              initial="hidden"
              animate="visible"
              variants={heroChildren}
            >
              THE FITTING ROOM LAYER FOR MODERN COMMERCE
            </motion.p>
            <motion.h1
              className="hero-title text-foreground font-light tracking-[-0.04em]"
              custom={1}
              initial="hidden"
              animate="visible"
              variants={heroChildren}
            >
              <span className="hero-title-line">Every customer, their perfect size.</span>
              <span className="block">Every time.</span>
            </motion.h1>
            <motion.p
              className="text-muted-foreground text-base sm:text-xl max-w-3xl mx-auto font-light tracking-tight"
              custom={2}
              initial="hidden"
              animate="visible"
              variants={heroChildren}
            >
              Figura adds intelligent size guidance to your entire catalog — reducing returns and building the confidence that converts.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2 mb-[1%]"
              custom={3}
              initial="hidden"
              animate="visible"
              variants={heroChildren}
            >
              <Link to="/contact">
                <Button size="lg" className="font-light tracking-tight rounded-full bg-white px-8 sm:px-14 text-base sm:text-xl h-12 sm:h-16 w-full sm:w-auto text-black hover:bg-white/90">
                  Book a Demo
                  <ArrowRight size={22} className="ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="relative z-10 w-full -mt-3 md:-mt-5"
          style={{ perspective: 1200 }}
          initial={{ opacity: 0, scale: 2.5, rotateX: -15, filter: "blur(20px)" }}
          animate={{ opacity: 1, scale: 1, rotateX: 0, filter: "blur(0px)" }}
          transition={{
            delay: 0.5,
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <div className="w-full min-h-[90px] overflow-hidden bg-black py-7">
            <p className="mb-[18px] text-center text-[11px] font-normal uppercase tracking-[0.1em] text-white/45">
              Trusted by leading fashion stores
            </p>
            <div className="w-full overflow-hidden whitespace-nowrap">
              <div className="brand-marquee-track inline-flex w-max items-center gap-[34px]">
                {marqueeBrands.map((brand, index) => (
                  <div key={`${brand}-${index}`} className="inline-flex items-center gap-[34px]">
                    <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/80 whitespace-nowrap">
                      {brand}
                    </span>
                    <span className="h-1 w-1 shrink-0 rounded-full bg-white/35" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Value proposition */}
      <section className="w-full bg-black px-4 md:px-8 pt-3 md:pt-4 mt-0 pb-6">
        <AnimatedSection>
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
            {impactStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-md border border-border/50 bg-muted/15 px-6 py-7 text-center interactive-glow"
              >
                <p className="font-title text-foreground text-5xl md:text-6xl leading-none">
                  {stat.value}
                </p>
                <p className="mt-3 text-sm font-normal uppercase tracking-[0.14em] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </section>

      <AnimatedSection className="w-full bg-black px-4 md:px-8 pt-8 pb-10">
        <div className="max-w-7xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              containScroll: "trimSnaps",
            }}
          >
            <div className="mb-8 flex items-center justify-between gap-4">
              <div className="w-16 shrink-0" />
              <p className="text-center text-muted-foreground text-sm font-light uppercase tracking-[0.2em]">
                Customer reviews
              </p>
              <div className="flex w-16 shrink-0 items-center justify-end gap-2">
                <CarouselPrevious className="static h-8 w-8 translate-y-0 border-border/60 bg-muted/20 text-foreground hover:bg-muted/40" />
                <CarouselNext className="static h-8 w-8 translate-y-0 border-border/60 bg-muted/20 text-foreground hover:bg-muted/40" />
              </div>
            </div>
            <CarouselContent>
              {customerReviews.map((review) => (
                <CarouselItem
                  key={`${review.name}-${review.company}`}
                  className="sm:basis-1/2 lg:basis-1/3"
                >
                  <article className="h-full rounded-md border border-border/50 bg-muted/10 px-6 py-7 text-left interactive-glow">
                    <p className="text-foreground/90 text-base md:text-lg font-light leading-relaxed">
                      “{review.quote}”
                    </p>
                    <div className="mt-6 border-t border-border/40 pt-4">
                      <p className="text-sm font-normal uppercase tracking-[0.14em] text-foreground">
                        {review.name}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {review.company}
                      </p>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default Index;
