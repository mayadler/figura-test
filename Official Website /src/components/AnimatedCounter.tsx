import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface AnimatedCounterProps {
  value: string;
  className?: string;
  duration?: number;
}

const AnimatedCounter = ({ value, className, duration = 2 }: AnimatedCounterProps) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState(value);

  const match = value.match(/^([\d.]+)(.*)$/);
  const numericPart = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const isInteger = Number.isInteger(numericPart);

  useEffect(() => {
    if (!isInView || !match) {
      setDisplayValue(value);
      return;
    }

    let startTime: number | null = null;
    let rafId = 0;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * numericPart;

      setDisplayValue(
        isInteger ? `${Math.round(current)}${suffix}` : `${current.toFixed(1)}${suffix}`
      );

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, numericPart, suffix, isInteger, duration]);

  return (
    <span ref={ref} className={className} style={{ display: "block" }}>
      {displayValue}
    </span>
  );
};

export default AnimatedCounter;

