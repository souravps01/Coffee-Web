"use client";

import { useRef, useEffect, useState } from "react";
import { useImageSequence } from "@/lib/useImageSequence";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const coffees = [
  { name: "Espresso Classic", price: "₹199", desc: "Pure, intense, and deeply aromatic.", badge: "Bestseller" },
  { name: "Cappuccino Roast", price: "₹249", desc: "Perfectly balanced with velvety foam.", badge: "Classic" },
  { name: "Mocha Delight", price: "₹299", desc: "A rich fusion of chocolate and espresso.", badge: "Sweet" },
  { name: "Arabica Premium", price: "₹349", desc: "100% Arabica beans with a smooth finish.", badge: "Premium" },
  { name: "Hazelnut Brew", price: "₹279", desc: "Nutty undertones with a warming aroma.", badge: "Flavored" },
  { name: "Dark Roast Elite", price: "₹399", desc: "Bold, smoky, and uncompromising.", badge: "Strong" },
  { name: "Vanilla Latte", price: "₹249", desc: "Creamy classic with Madagascar vanilla.", badge: "Smooth" },
  { name: "Cold Brew Classic", price: "₹199", desc: "Slow-steeped for 18 hours for zero bitterness.", badge: "Refreshing" },
  { name: "Caramel Roast", price: "₹289", desc: "Buttery caramel blended with rich espresso.", badge: "Popular" },
  { name: "Signature Blend", price: "₹499", desc: "Our secret house blend. A unique luxury experience.", badge: "Signature" },
];

export default function CoffeeSelector() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { images, loaded } = useImageSequence("sequence2", 120);
  const [activeIndex, setActiveIndex] = useState(0);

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

    const renderFrame = (index: number) => {
      if (images[index]) {
        const img = images[index];
        const canvasRatio = window.innerWidth / window.innerHeight;
        const imgRatio = img.width / img.height;
        let drawWidth, drawHeight, offsetX, offsetY;

        // Try to contain the image as large as possible without aggressive cropping
        if (canvasRatio > imgRatio) {
          drawHeight = window.innerHeight * 0.9;
          drawWidth = drawHeight * imgRatio;
          offsetX = (window.innerWidth - drawWidth) / 2;
          offsetY = (window.innerHeight - drawHeight) / 2;
        } else {
          drawWidth = window.innerWidth * 0.9;
          drawHeight = drawWidth / imgRatio;
          offsetX = (window.innerWidth - drawWidth) / 2;
          offsetY = (window.innerHeight - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    renderFrame(0);

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=500%", // Pin for 5 viewport heights to give time to scroll through 10 coffees
        pin: true,
        scrub: 1,
      },
    });

    const frameObject = { frame: 0 };
    timeline.to(frameObject, {
      frame: 119,
      snap: "frame",
      ease: "none",
      onUpdate: () => {
        const currentFrame = Math.round(frameObject.frame);
        renderFrame(currentFrame);
        const newIndex = Math.min(Math.floor(currentFrame / 12), 9);
        setActiveIndex(newIndex);
      },
    });

    const handleResize = () => {
      setCanvasSize();
      renderFrame(Math.round(frameObject.frame));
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
    <section ref={sectionRef} id="menu" className="relative w-full h-screen bg-brand-espresso flex items-center justify-center border-t border-brand-coffee/20 overflow-hidden">
      
      {/* Background large text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] md:text-[25vw] font-cursive opacity-[0.03] text-brand-cream whitespace-nowrap pointer-events-none z-0">
        {coffees[activeIndex].name.split(" ")[0]}
      </div>

      {/* Full Canvas for rotating coffee */}
      <div className="absolute inset-0 w-full h-full z-10 flex items-center justify-center pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full object-cover" />
      </div>

      {/* Foreground gradient for readable text */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-brand-espresso via-brand-espresso/80 to-transparent z-20 pointer-events-none" />

      {/* Selected Coffee Info - Floating at bottom */}
      <div className="absolute bottom-10 left-0 w-full px-8 md:px-16 z-30 flex flex-col md:flex-row items-end justify-between gap-8 pb-8 md:pb-16">
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col items-start max-w-xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-coffee bg-brand-espresso/50 backdrop-blur-sm text-brand-coffee text-[10px] md:text-xs uppercase tracking-widest mb-4">
              <Star className="w-3 h-3 md:w-4 md:h-4" />
              {coffees[activeIndex].badge}
            </div>
            
            <h2 className="text-4xl md:text-7xl font-serif text-brand-cream leading-none mb-3 drop-shadow-lg">
              {coffees[activeIndex].name}
            </h2>
            
            <p className="text-brand-cream/90 font-sans text-base md:text-xl font-light mb-6 drop-shadow-md max-w-md">
              {coffees[activeIndex].desc}
            </p>
            
            <div className="flex items-center gap-6">
              <span className="text-3xl md:text-4xl font-serif text-brand-coffee drop-shadow-md">
                {coffees[activeIndex].price}
              </span>
              <button className="px-6 py-2.5 md:px-8 md:py-3 bg-brand-coffee/90 backdrop-blur-md text-brand-cream border border-brand-coffee/50 font-sans uppercase tracking-[0.2em] text-xs hover:bg-brand-cream hover:text-brand-coffee transition-colors shadow-xl">
                Select
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
        
        {/* Variety Progress Indicator */}
        <div className="flex flex-row md:flex-col gap-3 self-center md:self-end pr-4 mt-8 md:mt-0">
          {coffees.map((_, idx) => (
            <div 
              key={idx} 
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${idx === activeIndex ? "bg-brand-coffee scale-150 w-8 md:w-1.5 md:h-8" : "bg-brand-cream/30"}`}
            />
          ))}
        </div>

      </div>
      
    </section>
  );
}
