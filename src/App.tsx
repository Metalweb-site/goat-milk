import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  Leaf,
  Users,
  HandHeart,
  ArrowRight,
  ShoppingCart,
  Milk,
  Sun,
  PlusCircle,
  Activity,
  Droplet,
  Menu
} from 'lucide-react';

const mockImages = {
  heroGoat: "/hero-goat.png",
  milk: "/milk.png",
  yogurt: "/yogurt.png",
  soap: "/soap.png",
  cheese: "/cheese.png",
  bottomHouse: "/bottom-house.png",
  kidsBreeding: "/kids-breeding.png",
  breedingDoes: "/breading-does.png",
  breedingBucks: "/breading-bucks.png",
  wealingAdults: "/wealing-adults.png",
};

export default function App() {
  const [slideIndex, setSlideIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [loadingStep, setLoadingStep] = useState(0);
  const [showHeroAnimation, setShowHeroAnimation] = useState(false);
  const [loadPercentage, setLoadPercentage] = useState(0);

  useEffect(() => {
    // 1. Loading steps for premium messages
    const steps = [0, 1, 2];
    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 850);

    // 2. Minimum screen display duration (e.g. 2550ms for steps to cycle beautifully)
    let minTimeDone = false;
    let imagesDone = false;

    const checkComplete = () => {
      if (minTimeDone && imagesDone) {
        setIsLoading(false);
      }
    };

    const minTimer = setTimeout(() => {
      minTimeDone = true;
      checkComplete();
    }, 2550);

    // 3. True image preloading
    const imageUrls = Object.values(mockImages);
    let loadedCount = 0;
    const totalCount = imageUrls.length;

    const incrementLoad = () => {
      loadedCount++;
      const rawPercent = totalCount > 0 ? (loadedCount / totalCount) * 105 : 100; // Let it reach slightly above to feel complete
      setLoadPercentage(Math.min(100, Math.round(rawPercent)));
      if (loadedCount >= totalCount) {
        imagesDone = true;
        checkComplete();
      }
    };

    if (totalCount === 0) {
      imagesDone = true;
      setLoadPercentage(100);
      checkComplete();
    } else {
      imageUrls.forEach((url) => {
        const img = new Image();
        img.src = url;
        img.onload = incrementLoad;
        img.onerror = incrementLoad; // Proceed gracefully even if an image fails to load
      });
    }

    return () => {
      clearInterval(stepInterval);
      clearTimeout(minTimer);
    };
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1280);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    const interval = setInterval(() => {
      setSlideIndex((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, [isMobile]);

  useEffect(() => {
    if (!isTransitioning) {
      const timer = setTimeout(() => {
        setIsTransitioning(true);
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isMobile) return;
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isMobile || touchStart === null || !isTransitioning) return;
    const touchDown = touchStart;
    const currentTouch = e.targetTouches[0].clientX;
    const diff = touchDown - currentTouch;

    if (diff > 50) {
      setSlideIndex((prev) => prev + 1);
      setTouchStart(null);
    } else if (diff < -50) {
      setSlideIndex((prev) => prev - 1);
      setTouchStart(null);
    }
  };

  const handleTouchEnd = () => {
    setTouchStart(null);
  };

  const handleTransitionEnd = () => {
    if (slideIndex === 5) {
      setIsTransitioning(false);
      setSlideIndex(1);
    } else if (slideIndex === 0) {
      setIsTransitioning(false);
      setSlideIndex(4);
    }
  };

  return (
    <div className="min-h-screen bg-farm-bg overflow-x-hidden font-sans">

      {/* Premium Loader Overlay */}
      <AnimatePresence mode="wait" onExitComplete={() => setShowHeroAnimation(true)}>
        {isLoading && (
          <motion.div
            key="loader-overlay"
            className="fixed inset-0 bg-[#f5f3e9] z-[9999] flex flex-col items-center justify-center overflow-hidden"
            initial={{ y: 0 }}
            exit={{
              y: "-100%",
              transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] }
            }}
          >
            {/* Subtle background overlay grid pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#2a4028 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

            {/* Ambient decorative glowing spots */}
            <motion.div
              className="absolute w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-[#375335]/5 mix-blend-multiply filter blur-3xl -top-20 -left-20"
              animate={{
                scale: [1, 1.1, 1],
                x: [0, 10, 0],
                y: [0, -10, 0]
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] rounded-full bg-[#8b9979]/5 mix-blend-multiply filter blur-3xl -bottom-10 -right-10"
              animate={{
                scale: [1, 1.15, 1],
                x: [0, -15, 0],
                y: [0, 15, 0]
              }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            />

            <div className="flex flex-col items-center relative z-10 max-w-md px-6 text-center select-none">
              {/* Emblem Logo */}
              <motion.div
                className="relative mb-8"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
              >
                {/* Rings pulsing in the background */}
                <span className="absolute inset-0 rounded-full bg-[#375335]/15 animate-ping" style={{ animationDuration: "2.5s" }} />
                <span className="absolute inset-[-10px] rounded-full border border-[#375335]/10 animate-pulse" />

                <div className="w-24 h-24 sm:w-28 sm:h-28 bg-[#375335] rounded-full flex items-center justify-center text-farm-bg shadow-xl border-[3px] border-[#e6e3d3]">
                  <motion.span
                    className="text-4xl sm:text-5xl drop-shadow-md"
                    animate={{
                      rotate: [0, -12, 12, -7, 7, 0],
                    }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                  >
                    🐐
                  </motion.span>
                </div>
              </motion.div>

              {/* Farm Brand Heading */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="mb-8"
              >
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[0.2em] text-[#2a4028] uppercase leading-none font-sans">
                  Happy Hooves
                </h1>
                <p className="text-xs sm:text-sm tracking-[0.3em] text-[#8b9979] uppercase font-bold mt-3">
                  Goat Farm & Creamery
                </p>
              </motion.div>

              {/* Progress Line */}
              <div className="w-48 h-[3px] bg-[#e6e3d3] rounded-full overflow-hidden mb-3 relative">
                <motion.div
                  className="absolute left-0 top-0 bottom-0 bg-[#375335] rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: `${loadPercentage}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </div>

              {/* Loader percentage indicator */}
              <div className="text-[10px] font-mono tracking-widest text-[#8b9979] font-bold mb-5">
                {loadPercentage}%
              </div>

              {/* Step Messages */}
              <div className="h-6 overflow-hidden">
                <AnimatePresence mode="popLayout">
                  <motion.p
                    key={loadingStep}
                    className="text-sm font-serif italic text-[#2c3628]/85"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    {[
                      "Sourcing finest green pastures...",
                      "Wholesome goodness in preparation...",
                      "Almost there, welcome to the farm..."
                    ][loadingStep]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <motion.nav
        className="flex items-center justify-between px-4 lg:px-16 py-3 lg:py-4 border-b border-farm-light/50 relative z-50"
        initial={{ y: -100, opacity: 0 }}
        animate={showHeroAnimation ? { y: 0, opacity: 1 } : { y: -100, opacity: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-2 lg:gap-3">
          <div className="w-12 h-12 lg:w-16 lg:h-16 bg-farm-green rounded-full flex items-center justify-center text-farm-bg">
            <span className="text-2xl lg:text-3xl">🐐</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl lg:text-2xl font-bold tracking-tight text-farm-green-dark uppercase leading-none">
              Happy<br className="hidden lg:block" /> Hooves
            </h1>
            <span className="text-[10px] lg:text-xs tracking-widest text-farm-green mt-0.5 lg:mt-1">Goat Farm</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-6 font-medium text-farm-green-dark text-sm">
          <a href="#" className="border-b-2 border-farm-green pb-1">Home</a>
          <a href="#" className="hover:text-farm-green transition-colors pb-1">About Us</a>
          <a href="#" className="hover:text-farm-green transition-colors pb-1">Our Goats</a>
          <a href="#" className="hover:text-farm-green transition-colors pb-1">Goats For Sale</a>
          <a href="#" className="hover:text-farm-green transition-colors pb-1">Products</a>
          <a href="#" className="hover:text-farm-green transition-colors pb-1">Gallery</a>
          <a href="#" className="hover:text-farm-green transition-colors pb-1">Blog</a>
          <a href="#" className="hover:text-farm-green transition-colors pb-1">Contact Us</a>
        </div>

        <div className="flex items-center gap-3 lg:gap-0">
          <button className="bg-farm-green hover:bg-farm-green-dark text-farm-bg px-4 py-2 lg:px-6 lg:py-2.5 rounded-full font-medium flex items-center gap-1.5 lg:gap-2 transition-colors text-sm lg:text-base">
            <span className="hidden lg:inline">🐐</span> Get in Touch
          </button>

          <button className="lg:hidden text-farm-green-dark p-1">
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="px-4 lg:px-16 pt-4 lg:pt-12 pb-16 lg:pb-24 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row relative min-h-[500px] lg:min-h-[650px] items-start lg:items-center w-full">

          <div className="z-20 mt-2 lg:mt-0 w-full lg:w-[50%] relative flex flex-col items-start lg:pt-12">

            {/* Container for text constrained on mobile so it sits left of the goat */}
            <div className="w-[60%] sm:w-[65%] lg:w-full pr-2 lg:pr-8">
              <motion.div
                className="relative inline-block mb-4 lg:mb-8 -mt-2 lg:mt-0"
                initial={{ x: -100, opacity: 0 }}
                animate={showHeroAnimation ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
              >
                {/* Sunburst lines */}
                <svg className="absolute -left-6 lg:-left-16 top-2 lg:top-10 w-8 lg:w-12 h-10 lg:h-16 text-[#3b5e30]" viewBox="0 0 40 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 20 Q22 18 30 15" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  <path d="M5 35 Q15 32 28 28" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  <path d="M12 48 Q20 42 28 38" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>

                <h2 className="font-script text-[42px] sm:text-[54px] lg:text-[110px] text-[#2c241b] leading-[0.85] lg:leading-[0.8] whitespace-nowrap relative z-10 font-bold -rotate-2">
                  Good for Goats,<br />
                  <span className="text-[#3b5e30] pl-6 lg:pl-16 inline-block mt-1 lg:mt-2">Good for You!</span>
                </h2>

                {/* Underline */}
                <svg className="absolute -bottom-2 lg:-bottom-6 left-6 lg:left-20 w-[85%] h-4 lg:h-6 text-[#3b5e30]" viewBox="0 0 300 20" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 15 Q150 0 300 10" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </motion.div>

              <motion.p
                className="text-[14px] sm:text-[15px] lg:text-[21px] text-[#2c241b] mb-4 lg:mb-14 max-w-[200px] sm:max-w-sm lg:max-w-lg font-sans font-medium leading-snug text-left"
                initial={{ x: -100, opacity: 0 }}
                animate={showHeroAnimation ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.95, ease: "easeOut" }}
              >
                We raise healthy<br className="sm:hidden" /> goats with love and<br className="sm:hidden" /> care to bring you<br className="sm:hidden" /> pure milk, wholesome<br className="sm:hidden" /> products and quality<br className="sm:hidden" /> goats for your farm<br className="sm:hidden" /> or family.
              </motion.p>
            </div>

            {/* Spacer to push tags down below the right-side goat on mobile */}
            <div className="h-[120px] sm:h-[180px] lg:hidden w-full"></div>

            {/* Tags overflow x on mobile */}
            <motion.div
              className="flex justify-center lg:justify-start gap-4 lg:gap-8 mb-8 lg:mb-14 mt-6 overflow-x-auto w-[100vw] -ml-4 px-4 lg:-ml-0 lg:px-0 lg:w-full lg:overflow-x-visible pb-4 lg:pb-0 scroll-smooth snap-x snap-mandatory"
              initial={{ y: 50, opacity: 0 }}
              animate={showHeroAnimation ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
              transition={{ duration: 0.6, delay: 1.75, ease: "easeOut" }}
            >
              <div className="flex flex-col items-center gap-2 lg:gap-3 text-center shrink-0 snap-start">
                <div className="w-14 h-14 lg:w-[85px] lg:h-[85px] flex items-center justify-center text-farm-bg bg-[#436531] relative" style={{ borderRadius: "50% 60% 40% 50% / 60% 50% 50% 40%" }}>
                  <Leaf className="w-6 h-6 lg:w-9 lg:h-9" strokeWidth={1.5} />
                </div>
                <span className="font-script text-[18px] lg:text-[28px] text-[#2c241b] font-bold leading-[0.9]">Natural<br />& Pure</span>
              </div>
              <div className="flex flex-col items-center gap-2 lg:gap-3 text-center shrink-0 snap-start">
                <div className="w-14 h-14 lg:w-[85px] lg:h-[85px] flex items-center justify-center text-farm-bg bg-[#436531] relative" style={{ borderRadius: "60% 40% 50% 50% / 40% 50% 60% 50%" }}>
                  <Heart className="w-6 h-6 lg:w-9 lg:h-9" strokeWidth={1.5} />
                </div>
                <span className="font-script text-[18px] lg:text-[28px] text-[#2c241b] font-bold leading-[0.9]">Ethical<br />Farming</span>
              </div>
              <div className="flex flex-col items-center gap-2 lg:gap-3 text-center shrink-0 snap-start">
                <div className="w-14 h-14 lg:w-[85px] lg:h-[85px] flex items-center justify-center text-farm-bg bg-[#436531] relative" style={{ borderRadius: "40% 50% 60% 40% / 50% 60% 40% 50%" }}>
                  <Users className="w-6 h-6 lg:w-9 lg:h-9" strokeWidth={1.5} />
                </div>
                <span className="font-script text-[18px] lg:text-[28px] text-[#2c241b] font-bold leading-[0.9]">Happy Goats<br />Better Life</span>
              </div>
              <div className="flex flex-col items-center gap-2 lg:gap-3 text-center shrink-0 snap-start">
                <div className="w-14 h-14 lg:w-[85px] lg:h-[85px] flex items-center justify-center text-farm-bg bg-[#436531] relative" style={{ borderRadius: "55% 45% 55% 45% / 45% 55% 45% 55%" }}>
                  <HandHeart className="w-6 h-6 lg:w-9 lg:h-9" strokeWidth={1.5} />
                </div>
                <span className="font-script text-[18px] lg:text-[28px] text-[#2c241b] font-bold leading-[0.9]">Sustainable<br />Practices</span>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row w-full lg:w-auto items-stretch sm:items-center gap-3 lg:gap-6 z-30"
              initial={{ y: 30, opacity: 0 }}
              animate={showHeroAnimation ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
              transition={{ duration: 0.5, delay: 2.1, ease: "easeOut" }}
            >
              <button className="bg-[#436531] hover:bg-[#324f22] text-farm-bg px-6 lg:px-10 py-3.5 lg:py-4 font-bold flex items-center justify-center gap-2 transition-colors text-[15px] lg:text-[17px] cursor-pointer text-center" style={{ borderRadius: "8px 12px 6px 14px / 12px 8px 14px 6px" }}>
                Explore Our Products <ArrowRight className="w-5 h-5 lg:w-6 lg:h-6" />
              </button>
              <button className="border-[3px] border-[#436531] text-[#436531] bg-transparent hover:bg-[#436531]/5 px-6 lg:px-10 py-3.5 lg:py-4 font-bold flex items-center justify-center gap-2 transition-colors text-[15px] lg:text-[17px] cursor-pointer text-center" style={{ borderRadius: "14px 8px 16px 10px / 10px 16px 8px 14px" }}>
                Goats For Sale <span className="text-xl lg:text-2xl ml-1">🐐</span>
              </button>
            </motion.div>
          </div>

          <div className="absolute top-10 lg:top-0 right-0 sm:right-[-5%] lg:right-[0%] w-[65%] sm:w-[50%] lg:w-[55%] z-10 pointer-events-none isolate border-0 h-auto min-h-[350px] lg:bottom-0 lg:h-auto overflow-visible">
            <div className="relative z-10 w-full h-[350px] lg:h-full lg:flex lg:justify-end lg:items-end lg:pb-12 border-0">
              <motion.img
                src={mockImages.heroGoat}
                alt="Happy Goat"
                className="w-[125%] max-w-none lg:w-full h-full lg:h-auto lg:max-h-[650px] object-cover object-left-top lg:object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.15)] lg:drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)] mix-blend-multiply lg:scale-95 lg:origin-bottom border-0"
                initial={{ x: 120, opacity: 0 }}
                animate={showHeroAnimation ? { x: 0, opacity: 1 } : { x: 120, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.65, ease: "easeOut" }}
              />
            </div>

            {/* Pure Goodness Splash */}
            <motion.div
              className="absolute top-[190px] sm:bottom-[10px] left-[-10%] sm:left-[-15%] lg:top-[50%] lg:left-auto lg:right-[5%] z-30 w-28 h-28 lg:w-56 lg:h-56 bg-farm-green-dark rounded-full flex flex-col items-center justify-center text-farm-bg shadow-2xl border-[2px] border-farm-bg before:absolute before:inset-[-4px] lg:before:inset-[-6px] before:rounded-full before:border-[2px] lg:before:border-[3px] before:border-farm-green-dark border-dashed backdrop-blur-sm bg-opacity-95 pointer-events-auto"
              initial={{ scale: 3.5, opacity: 0, rotate: -40 }}
              animate={showHeroAnimation ? { scale: 1, opacity: 1, rotate: 12 } : { scale: 3.5, opacity: 0, rotate: -40 }}
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 14,
                delay: 1.35
              }}
              style={{ pointerEvents: "auto" }}
            >
              <span className="font-script text-[20px] lg:text-[45px] mb-0 -mt-1 lg:-mt-2 text-farm-bg">Pure</span>
              <span className="text-[14px] lg:text-[34px] font-bold uppercase tracking-wider leading-none text-farm-bg">Goodness</span>
              <span className="text-[6px] lg:text-[11px] uppercase tracking-[0.15em] mt-1 lg:mt-3 opacity-90 font-medium text-farm-bg">In Every Drop</span>
              <Heart className="w-2 h-2 lg:w-4 lg:h-4 text-farm-bg mt-1.5 lg:mt-2.5 stroke-farm-bg fill-transparent opacity-80" strokeWidth={1.5} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Banner */}
      <section className="w-full max-w-[1600px] mx-auto pt-6 pb-12 relative z-20 overflow-hidden hide-scrollbar">
        <div className="relative w-full py-10 lg:py-14 flex items-center justify-center">
          {/* Brush strokes using svg filter mask */}
          <div className="absolute inset-0 z-0 pointer-events-none drop-shadow-sm">
            <svg className="w-full h-full text-[#f4ecd8]" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <filter id="brush-edge" x="-10%" y="-10%" width="120%" height="120%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.005 0.3" numOctaves="4" result="noise" />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="60" xChannelSelector="R" yChannelSelector="G" />
                  <feGaussianBlur stdDeviation="0.5" />
                </filter>
                <linearGradient id="fade-mask" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="8%" stopColor="white" />
                  <stop offset="92%" stopColor="white" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
                <mask id="edge-mask">
                  <rect x="-10%" y="-10%" width="120%" height="120%" fill="url(#fade-mask)" filter="url(#brush-edge)" />
                </mask>
              </defs>
              <rect x="0" y="0" width="100%" height="100%" fill="currentColor" mask="url(#edge-mask)" />
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-0 lg:divide-x divide-black/10"
          >

            {/* Item 1 */}
            <div className="flex flex-col items-center text-center px-4 lg:px-8">
              <div className="w-[72px] h-[72px] mb-4 rounded-full flex items-center justify-center relative" style={{ backgroundColor: "#e4dfc9", borderRadius: "55% 45% 60% 40% / 40% 60% 45% 55%" }}>
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#2c3a21" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className="opacity-90">
                  <path d="M7 8C4 8 2 10 2 10c2.5 1.5 3.5 4 4 5" />
                  <path d="M17 8c3 0 5 2 5 2-2.5 1.5-3.5 4-4 5" />
                  <path d="M10 6c-1-3-3-4-3-4 2.5 0 4 2.5 4 4" />
                  <path d="M14 6c1-3 3-4 3-4-2.5 0-4 2.5-4 4" />
                  <path d="M16 9c0 3-1 8-4 11s-4-8-4-11 1.5-5 4-5 4 2 4 5z" />
                  <circle cx="9.5" cy="10" r="1.5" fill="#2c3a21" stroke="none" />
                  <circle cx="14.5" cy="10" r="1.5" fill="#2c3a21" stroke="none" />
                  <path d="M11 15h2" />
                  <path d="M12 15v3" />
                  <path d="M11 18h2" />
                  <path d="M12 19.5l-1.5 3.5h3l-1.5-3.5" />
                </svg>
              </div>
              <h3 className="font-bold text-[16px] text-[#1c1a16] uppercase mb-2 tracking-[0.03em] font-sans leading-tight">Healthy Goats</h3>
              <p className="text-[14px] text-[#332f29] leading-[1.6] font-sans font-medium">Well cared, well fed<br />and always happy.</p>
            </div>

            {/* Item 2 */}
            <div className="flex flex-col items-center text-center px-4 lg:px-8">
              <div className="w-[72px] h-[72px] mb-4 rounded-full flex items-center justify-center relative" style={{ backgroundColor: "#e4dfc9", borderRadius: "45% 55% 40% 60% / 55% 45% 60% 40%" }}>
                <Milk className="w-[32px] h-[32px] text-[#2c3a21] opacity-90" strokeWidth={1.3} />
              </div>
              <h3 className="font-bold text-[16px] text-[#1c1a16] uppercase mb-2 tracking-[0.03em] font-sans leading-tight">Nutritious Milk</h3>
              <p className="text-[14px] text-[#332f29] leading-[1.6] font-sans font-medium">Pure goat milk packed with<br />nature's goodness.</p>
            </div>

            {/* Item 3 */}
            <div className="flex flex-col items-center text-center px-4 lg:px-8">
              <div className="w-[72px] h-[72px] mb-4 rounded-full flex items-center justify-center relative" style={{ backgroundColor: "#e4dfc9", borderRadius: "60% 40% 55% 45% / 45% 55% 40% 60%" }}>
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#2c3a21" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className="opacity-90">
                  <path d="M12 22v-6" />
                  <path d="M12 16c-3.5 0-7-2.5-7-7 3.5 0 7 2.5 7 7z" />
                  <path d="M5 9l7 7" />
                  <path d="M12 19c4 0 8-3 8-8-4 0-8 3-8 8z" />
                  <path d="M20 11l-8 8" />
                </svg>
              </div>
              <h3 className="font-bold text-[16px] text-[#1c1a16] uppercase mb-2 tracking-[0.03em] font-sans leading-tight">Natural Products</h3>
              <p className="text-[14px] text-[#332f29] leading-[1.6] font-sans font-medium">Wholesome products made<br />the natural way.</p>
            </div>

            {/* Item 4 */}
            <div className="flex flex-col items-center text-center px-4 lg:px-8">
              <div className="w-[72px] h-[72px] mb-4 rounded-full flex items-center justify-center relative" style={{ backgroundColor: "#e4dfc9", borderRadius: "40% 60% 45% 55% / 60% 40% 55% 45%" }}>
                <Users className="w-[34px] h-[34px] text-[#2c3a21] opacity-90" strokeWidth={1.3} />
              </div>
              <h3 className="font-bold text-[16px] text-[#1c1a16] uppercase mb-2 tracking-[0.03em] font-sans leading-tight">Trust & Transparency</h3>
              <p className="text-[14px] text-[#332f29] leading-[1.6] font-sans font-medium">Honest practices you can<br />always rely on.</p>
            </div>

          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section className="px-4 lg:px-16 py-16 lg:py-24 bg-[#fdfbf6] relative border-b border-[#e4dfc9]/50 overflow-hidden">
        <svg width="0" height="0" className="absolute">
          <defs>
            <filter id="watercolor-blob">
              <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="25" xChannelSelector="R" yChannelSelector="G" />
              <feGaussianBlur stdDeviation="1" />
            </filter>
            <filter id="watercolor-button">
              <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>

        <div className="max-w-[1400px] mx-auto flex flex-col xl:flex-row gap-12 lg:gap-8 items-center xl:items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="xl:w-[25%] shrink-0 flex flex-col items-center xl:items-start text-center xl:text-left"
          >
            <span className="font-script text-[42px] lg:text-[46px] text-[#345321] leading-none mb-1">Our</span>
            <h2 className="text-[32px] lg:text-[38px] font-bold text-[#1c1a16] uppercase tracking-[0.02em] leading-none mb-2 font-sans block overflow-visible">GOAT GOODNESS</h2>
            <div className="flex items-center justify-center xl:justify-start gap-3 mb-8">
              <span className="font-script text-[42px] lg:text-[46px] text-[#345321] leading-none">Just for You!</span>
              <Heart className="w-6 h-6 text-[#345321] stroke-[#345321] fill-transparent -mt-1" strokeWidth={2} />
            </div>

            <button className="relative text-farm-bg px-8 py-3.5 font-bold flex items-center gap-2 text-[16px] cursor-pointer group border-0 bg-transparent mt-2">
              <div className="absolute inset-0 bg-[#354f24] min-w-full min-h-full rounded-[4px] group-hover:bg-[#2a401d] transition-colors scale-[1.05]" style={{ filter: "url(#watercolor-button)" }}></div>
              <span className="relative z-10 flex items-center gap-2">Shop All Products <ShoppingCart className="w-5 h-5" /></span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="xl:w-[75%] w-full relative overflow-hidden xl:overflow-visible pb-10"
          >
            <div
              className={`flex select-none pt-8 gap-8 md:gap-14 xl:gap-10 justify-start px-4 ${isTransitioning ? "transition-transform duration-500 ease-in-out" : ""}`}
              style={isMobile ? {
                transform: `translateX(calc(50vw - 127px - ${slideIndex * 210}px))`,
                width: "max-content",
                gap: "20px"
              } : {
                width: "100%",
              }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onTransitionEnd={handleTransitionEnd}
            >
              {(isMobile ? [
                { name: "Goat Cheese\n—", img: "/cheese.png", color: "#c995ba", originalIndex: 3 },
                { name: "Fresh\nGoat Milk", img: "/milk.png", color: "#95cbe1", originalIndex: 0 },
                { name: "Goat Milk\nYogurt", img: "/yogurt.png", color: "#a5c96a", originalIndex: 1 },
                { name: "Goat Milk\nSoap", img: "/soap.png", color: "#deb678", originalIndex: 2 },
                { name: "Goat Cheese\n—", img: "/cheese.png", color: "#c995ba", originalIndex: 3 },
                { name: "Fresh\nGoat Milk", img: "/milk.png", color: "#95cbe1", originalIndex: 0 },
              ] : [
                { name: "Fresh\nGoat Milk", img: "/milk.png", color: "#95cbe1", originalIndex: 0 },
                { name: "Goat Milk\nYogurt", img: "/yogurt.png", color: "#a5c96a", originalIndex: 1 },
                { name: "Goat Milk\nSoap", img: "/soap.png", color: "#deb678", originalIndex: 2 },
                { name: "Goat Cheese\n—", img: "/cheese.png", color: "#c995ba", originalIndex: 3 },
              ]).map((prod, i) => {
                const isActive = isMobile
                  ? (i === slideIndex)
                  : false;
                return (
                  <div
                    key={i}
                    onClick={() => { if (isMobile) setSlideIndex(prod.originalIndex + 1); }}
                    className={`relative flex flex-col items-center justify-start shrink-0 group cursor-pointer w-[190px] xl:w-[210px] h-[280px] lg:h-[320px] pt-10 lg:pt-12 transition-all duration-500 ease-in-out ${isMobile
                        ? (isActive ? 'scale-115 opacity-100 z-20 drop-shadow-xl' : 'scale-[0.82] opacity-45 z-10 filter blur-[0.4px]')
                        : 'scale-100 hover:scale-105 opacity-100'
                      }`}
                  >
                    <div className="absolute inset-0 rounded-[42%_58%_45%_55%/48%_52%_55%_45%] opacity-90 transition-all group-hover:scale-105 duration-500 will-change-transform" style={{ backgroundColor: prod.color, filter: "url(#watercolor-blob)" }}></div>
                    <img src={prod.img} alt={prod.name.replace('\n', ' ')} className="w-[140px] h-[140px] lg:w-[170px] lg:h-[170px] object-contain relative z-10 group-hover:scale-110 transition-transform duration-500 drop-shadow-lg mb-4" />
                    <h4 className="relative z-10 font-bold text-[#1c1a16] text-center whitespace-pre-line text-[16px] lg:text-[18px] leading-[1.25] font-sans tracking-wide px-4">{prod.name}</h4>
                  </div>
                );
              })}
            </div>

            {/* Pagination Dots (Only on Mobile) */}
            {isMobile && (
              <div className="flex justify-center gap-2.5 mt-6">
                {[0, 1, 2, 3].map((idx) => {
                  const activeOriginalIndex = (slideIndex - 1 + 12) % 4;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSlideIndex(idx + 1)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${activeOriginalIndex === idx ? "bg-[#345321] w-6" : "bg-[#345321]/30 hover:bg-[#345321]/50"
                        }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Quality Goats Section */}
      <section className="px-4 lg:px-16 py-12 xl:py-24 bg-[#fbf8f1] relative border-b border-[#e4dfc9]/40">
        <div className="max-w-[1400px] mx-auto flex flex-col xl:flex-row gap-12 xl:gap-8 items-start">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="xl:w-[25%] shrink-0 xl:pr-6 flex flex-col pt-2"
          >
            <h2 className="font-script text-[46px] lg:text-[54px] text-[#345321] leading-[1.1] mb-0 tracking-tight">Quality Goats</h2>
            <div className="flex items-center gap-3 mb-6">
              <h3 className="font-script text-[46px] lg:text-[54px] text-[#345321] leading-[1.1] tracking-tight">For Every Need</h3>
              <Heart className="w-7 h-7 text-[#345321] stroke-[#345321] fill-transparent mb-1" strokeWidth={1.5} />
            </div>
            <p className="text-[#332f29] font-sans font-medium text-[15px] lg:text-[16px] mb-10 leading-[1.6]">
              From healthy kids to breeding stock, we have the right goats for your farm, business or family.
            </p>

            <button className="relative text-farm-bg px-8 py-4 font-bold flex items-center justify-center gap-3 text-[16px] cursor-pointer group border-0 bg-transparent mt-2 self-start">
              <div className="absolute inset-0 bg-[#354f24] min-w-full min-h-full rounded-[4px] group-hover:bg-[#2a401d] transition-colors" style={{ filter: "url(#watercolor-button)" }}></div>
              <span className="relative z-10 flex items-center gap-2">View Our Goats
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="ml-1 opacity-90">
                  <path d="M20 7.5a1.5 1.5 0 0 0-2-1c-1 0-2 1-2 1l-1 1h-5s-2-1-3-1-2 1-2 2 1 2 2 2v5a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-4h3v4a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-4c0 0 2 .5 3-.5s0-2.5 0-2.5h1a1.5 1.5 0 0 0 1-1.5z" />
                  <path d="M16 4l1-2 M18 5l2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg> <ArrowRight className="w-5 h-5 ml-1" />
              </span>
            </button>
          </motion.div>

          <div className="xl:w-[75%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 xl:gap-5 w-full">
            {[
              { tag: "Healthy\n& Strong", title: "Kids (Breeding)", desc: "Well-nourished and ready\nfor your herd.", img: "/kids-breeding.png" },
              { tag: "High\nQuality", title: "Breeding Does", desc: "Excellent genetics for a\nstronger tomorrow.", img: "/breading-does.png" },
              { tag: "Proven\nBreeders", title: "Breeding Bucks", desc: "Strong, healthy bucks for\nbetter generations.", img: "/breading-bucks.png" },
              { tag: "Farm\nReady", title: "Weanlings & Adults", desc: "Great for farming,\nbusiness or meat.", img: "/wealing-adults.png" },
            ].map((goat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}
                className="flex flex-col group cursor-pointer bg-[#fdfbf6] p-2.5 lg:p-3 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-[#e4dfc9]/60 relative"
              >
                <div className="w-full aspect-[4/5] relative mb-10 lg:mb-12 isolate">
                  <div className="w-full h-full overflow-hidden relative z-0 rounded-sm" style={{ filter: "url(#watercolor-button)" }}>
                    <img src={goat.img} alt={goat.title} className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110" />
                  </div>

                  {/* Badge overlaps the image and card background */}
                  <div className="absolute -bottom-6 left-1 w-[68px] h-[68px] lg:w-[75px] lg:h-[75px] bg-[#436531] text-white flex flex-col items-center justify-center p-2 text-center z-10 shadow-sm" style={{ borderRadius: "55% 45% 60% 40% / 40% 60% 45% 55%" }}>
                    <span className="leading-[1.1] text-[10px] lg:text-[11px] font-bold tracking-wide whitespace-pre-line drop-shadow-sm">{goat.tag}</span>
                  </div>
                </div>

                <div className="text-center px-1 pb-4">
                  <h4 className="font-bold text-[16px] lg:text-[18px] text-[#1c1a16] mb-1.5 lg:mb-2 font-sans tracking-[0.01em]">{goat.title}</h4>
                  <p className="text-[13px] lg:text-[14px] text-[#332f29] font-medium leading-[1.4] whitespace-pre-line tracking-wide opacity-90">{goat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainable Farming Section */}
      <section className="px-4 lg:px-16 py-16 lg:py-24 bg-farm-bg relative">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full aspect-video lg:aspect-square max-h-[500px] flex items-center justify-center"
          >
            <img src="/bottom-house.png" alt="Farmhouse" className="w-full h-full object-contain" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <h2 className="font-script text-4xl text-farm-green mb-2">Our Farm, Our Promise</h2>
            <h3 className="text-3xl font-bold text-farm-green-dark uppercase mb-6 leading-tight">
              SUSTAINABLE FARMING.<br />A BETTER TOMORROW.
            </h3>
            <p className="text-farm-text/80 font-serif mb-10 max-w-md">
              At Happy Hooves Goat Farm, we follow sustainable practices that ensure the well-being of our goats, our land, and our community.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-center gap-3">
                <Leaf className="w-8 h-8 text-farm-green shrink-0" />
                <span className="font-bold text-sm text-farm-green-dark leading-tight">Eco-Friendly<br />Practices</span>
              </div>
              <div className="flex items-center gap-3">
                <Heart className="w-8 h-8 text-farm-green shrink-0 fill-farm-green/20" />
                <span className="font-bold text-sm text-farm-green-dark leading-tight">Care for Animals<br />and Nature</span>
              </div>
              <div className="flex items-center gap-3 sm:col-span-2">
                <Users className="w-8 h-8 text-farm-green shrink-0" />
                <span className="font-bold text-sm text-farm-green-dark leading-tight">Supporting Local<br />Communities</span>
              </div>
            </div>

            <button className="bg-farm-green hover:bg-farm-green-dark text-farm-bg px-8 py-3.5 rounded-full font-medium inline-flex items-center gap-2 transition-colors">
              Learn More About Us <ArrowRight className="w-5 h-5" />
            </button>

            {/* Note badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 3 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.4 }}
              className="absolute top-0 -right-4 lg:-right-12 bg-[#fdfaf1] p-4 lg:p-6 shadow-xl border border-farm-green/10 w-64 rounded-sm hidden md:block origin-center"
            >
              <div className="relative border-2 border-dashed border-[#d1cbb0] p-2 mb-4 bg-white">
                <img src="/kids-breeding.png" alt="Goat" className="w-full aspect-square object-cover grayscale opacity-90 sepia-[0.3]" />
                {/* Tape mock */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-[rgba(235,225,185,0.7)] shadow-sm -rotate-3"></div>
              </div>
              <p className="font-script text-xl text-farm-green-dark leading-tight text-center">
                Thank you for supporting ethical farming and choosing natural! <Leaf className="w-4 h-4 inline text-farm-green" />
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer Strip */}
      <footer className="bg-farm-green-dark text-farm-light py-8 px-4 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-8 h-auto pb-safe z-40 relative">
        <div className="flex items-center gap-2">
          <div className="flex flex-col">
            <h2 className="font-script text-3xl text-farm-accent leading-none -mb-1">Good for you.</h2>
            <h2 className="font-script text-3xl text-farm-bg leading-none flex items-center gap-2">
              Good for everyone. <Heart className="w-5 h-5 text-farm-accent stroke-current fill-transparent ml-2" strokeWidth={2} />
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-6 lg:gap-12">
          <div className="flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-farm-accent" />
            <span className="text-sm font-medium">Boosts<br />Immunity</span>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-farm-accent" />
            <span className="text-sm font-medium">Easy to<br />Digest</span>
          </div>
          <div className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-farm-accent" />
            <span className="text-sm font-medium">Healthy Skin<br />& Hair</span>
          </div>
          <div className="flex items-center gap-2">
            <Droplet className="w-5 h-5 text-farm-accent" />
            <span className="text-sm font-medium">Rich in Calcium<br />& Protein</span>
          </div>
        </div>

        <Heart className="w-10 h-10 text-farm-green-dark stroke-farm-accent fill-transparent hidden lg:block opacity-30" strokeWidth={1} />
      </footer>
    </div>
  );
}
