// components/RevealOnScroll.tsx
import { useEffect, useRef } from "react";

export const RevealOnScroll = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && ref.current) {
          ref.current.classList.add("visible");
          observer.unobserve(ref.current);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const baseStyle: React.CSSProperties = {
    opacity: 0,
    transform: "translateY(20px)",
    transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
    willChange: "opacity, transform",
  };


  return (
    <>
      <div
        ref={ref}
        className="reveal"
        style={baseStyle}
      >
        {children}
      </div>

      <style>
        {`
          .reveal.visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
          }
        `}
      </style>
    </>
  );
};
