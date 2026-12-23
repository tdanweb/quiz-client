const dummy_cards = [
  {
    id: 1,
    title: "Learn Without Limits",
    image:
      "https://res.cloudinary.com/demo/image/upload/sample.jpg",
    description:
      "Explore new possibilities and expand your knowledge with our learning platform.",
    buttonText: "Get Started",
    link: "/get-started",
  },
  {
    id: 2,
    title: "Achieve More Together",
    image:
      "https://res.cloudinary.com/demo/image/upload/balloons.jpg",
    description:
      "Collaborate, learn, and grow with a community committed to excellence.",
    buttonText: "Explore More",
    link: "/explore",
  },
  {
    id: 3,
    title: "Your Future Starts Here",
    image:
      "https://res.cloudinary.com/demo/image/upload/kitten.jpg",
    description:
      "Take the next step towards achieving your personal and professional goals.",
    buttonText: "Discover More",
    link: "/discover",
  },
];



import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CardSlider({
  duration = 3,
  cards = dummy_cards,
  style = "slide",
}) {
  const [current, setCurrent] = useState(0);
  const [typedText, setTypedText] = useState("");

  const activeCard = cards[current];

  const animations = {
    fadein: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },

    slide: {
      initial: { opacity: 0, x: 80 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -80 },
    },

    scale: {
      initial: { opacity: 0, scale: 0.85 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.85 },
    },
  };

  const transition = {
    duration: 0.6,
    ease: "easeInOut",
  };

  const animation = animations[style] || animations.fadein;

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % cards.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + cards.length) % cards.length);
  };

  // Autoplay
  useEffect(() => {
    if (cards.length <= 1) return;

    const timer = setInterval(nextSlide, duration * 1000);

    return () => clearInterval(timer);
  }, [duration, cards.length]);

  // Typewriter effect
  useEffect(() => {
    if (!activeCard) return;

    setTypedText("");

    const text = activeCard.description || "";
    let index = 0;

    const timer = setInterval(() => {
      index++;
      setTypedText(text.slice(0, index));

      if (index >= text.length) {
        clearInterval(timer);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [current, activeCard]);

  if (!cards.length) return null;

  return (
    <div className="relative w-full max-w-4xl mx-auto overflow-hidden rounded-2xl">

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCard.id}
          initial={animation.initial}
          animate={animation.animate}
          exit={animation.exit}
          transition={transition}
          className="relative min-h-[420px] bg-slate-900 text-white rounded-2xl overflow-hidden"
        >

          {/* Background Image */}
          <motion.img
            src={activeCard.image}
            alt={activeCard.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.45 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center min-h-[420px] p-8 md:p-12">

            <h2 className="text-3xl md:text-5xl font-bold mb-5">
              {activeCard.title}
            </h2>

            <p className="text-base md:text-lg max-w-xl min-h-20 leading-relaxed">
              {typedText}
              <span className="animate-pulse">|</span>
            </p>

            <a
              href={activeCard.link}
              className="mt-7 w-fit px-6 py-3 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition"
            >
              {activeCard.buttonText}
            </a>

          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      {cards.length > 1 && (
        <div className="absolute bottom-5 right-5 z-20 flex gap-3">

          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="p-3 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="p-3 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur"
          >
            <ChevronRight size={22} />
          </button>

        </div>
      )}

    </div>
  );
}
