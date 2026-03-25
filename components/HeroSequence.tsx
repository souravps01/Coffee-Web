"use client";

import { useRef, useEffect } from "react";
import { useImageSequence } from "@/lib/useImageSequence";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HeroSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { images, loaded } = useImageSequence("sequence1", 120);

  useEffect(() => {
    if (!loaded || !canvasRef.current || !sectionRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const setCanvasSize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    
    setCanvasSize();

    const renderFrame = (index: number, progress: number) => {
      if (images[index]) {
        const img = images[index];
        const imgRatio = img.width / img.height;
        let drawWidth, drawHeight;

        // Cap the width to native image bounds (or a reasonable max) to prevent aggressive blurry stretching
        drawWidth = Math.min(img.width * 1.5, window.innerWidth * 0.95, 800);
        drawHeight = drawWidth / imgRatio;

        let offsetY;
        // Only pan if the drawn image is actually taller than the screen
        if (drawHeight > window.innerHeight) {
          const startY = 0;
          const endY = window.innerHeight - drawHeight; 
          offsetY = startY + (endY - startY) * progress;
        } else {
          // Otherwise simply center it vertically
          offsetY = (window.innerHeight - drawHeight) / 2;
        }
        
        const offsetX = (window.innerWidth - drawWidth) / 2;

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    renderFrame(0, 0);

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1, // Smooth scrub
      },
    });

    const frameObject = { frame: 0, progress: 0 };
    timeline.to(frameObject, {
      frame: 119,
      progress: 1, // Interpolates 0 to 1 for the panning effect
      snap: "frame",
      ease: "none",
      onUpdate: () => renderFrame(Math.round(frameObject.frame), frameObject.progress),
    });

    const handleResize = () => {
      setCanvasSize();
      renderFrame(Math.round(frameObject.frame), frameObject.progress);
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);
    
    return () => {
      window.removeEventListener("resize", handleResize);
      timeline.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [loaded, images]);

  return (
    <section ref={sectionRef} id="hero" className="relative w-full h-[300vh] bg-brand-espresso">
      {/* Sticky Canvas Container acts as background for 300vh */}
      <div className="sticky top-0 w-full h-screen overflow-hidden z-0">
        <canvas
          ref={canvasRef}
          className="w-full h-full pointer-events-none"
        />
        <div className="absolute inset-0 z-10 bg-black/20 pointer-events-none" />
      </div>
      
      {/* Div 1: Hero Jar Content */}
      <div className="absolute top-0 left-0 w-full h-screen flex flex-col items-center justify-center pointer-events-none z-10 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
        >
          <h1 className="font-cursive text-7xl md:text-9xl text-brand-cream drop-shadow-2xl">
            Veloura Coffee
          </h1>
          <p className="font-serif text-lg md:text-2xl text-brand-cream mt-6 tracking-[0.4em] uppercase opacity-90 drop-shadow-md">
            Brewed to Perfection
          </p>
        </motion.div>
      </div>

      {/* Div 2: Flowing Coffee Content */}
      <div className="absolute top-[150vh] left-0 w-full flex flex-col items-center justify-center pointer-events-none z-10 px-4 text-center">
        <div className="p-8 md:p-12 rounded-2xl backdrop-blur-sm bg-brand-espresso/20 border border-brand-cream/10 max-w-2xl opacity-0 transform translate-y-20 transition-all duration-1000" style={{ opacity: 1, transform: 'translateY(0)' }}>
          <h2 className="font-serif text-4xl md:text-6xl text-brand-cream drop-shadow-2xl mb-6">
            Unleash the Aroma
          </h2>
          <p className="font-sans text-brand-cream/90 text-sm md:text-lg leading-relaxed drop-shadow-lg">
            Every bean is carefully selected. Watch the magic unfold as the beans descend, crafting the perfect foundation for your cup. 
          </p>
        </div>
      </div>

      {/* Loading State */}
      {!loaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-espresso">
          <div className="w-12 h-12 border-4 border-brand-coffee border-t-brand-cream rounded-full animate-spin mb-4" />
          <p className="text-brand-cream font-serif tracking-widest uppercase text-sm">Brewing experience...</p>
        </div>
      )}
    </section>
  );
}
