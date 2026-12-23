import { useEffect, useState } from "react";
import axios from "axios";
import CardSlider from "./card-slider";
import { mainAPI } from "../api";

const API = `${mainAPI}/api/get-homepage-cards`;
const MAX_WAIT = 18;

const preloadImage = (src) =>
  new Promise((resolve) => {
    if (!src) return resolve(false);

    const image = new Image();

    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = src;

    // Handles images already cached by the browser.
    if (image.complete) resolve(image.naturalWidth > 0);
  });

export default function HomeHeaderCards() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [countdown, setCountdown] = useState(MAX_WAIT);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    let finished = false;

    const startTime = Date.now();

    const countdownInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const remaining = Math.max(0, MAX_WAIT - elapsed);

      if (mounted) setCountdown(remaining);
    }, 250);

    const timeout = new Promise((resolve) => {
      setTimeout(() => resolve("timeout"), MAX_WAIT * 1000);
    });

    const loadCards = async () => {
      try {
        const response = await axios.get(API);

        const fetchedCards =
          response.data?.data?.cards ||
          response.data?.cards ||
          [];

        if (!mounted) return;

        const formattedCards = fetchedCards.map((card) => ({
          ...card,
          image: card.imageUrl || card.image,
        }));

        if (!formattedCards.length) {
          setCards([]);
          setLoading(false);
          return;
        }

        // Preload all Cloudinary images.
        const imageLoading = Promise.allSettled(
          formattedCards.map((card) => preloadImage(card.image))
        );

        // Wait for all images, but never longer than 18 seconds.
        await Promise.race([imageLoading, timeout]);

        if (!mounted || finished) return;

        finished = true;
        setCards(formattedCards);
        setLoading(false);
      } catch (err) {
        console.error("Homepage cards error:", err);

        if (mounted) {
          setError("Unable to load homepage highlights.");
          setLoading(false);
        }
      }
    };

    loadCards();

    // If image loading takes too long, show the cards anyway.
    const fallback = setTimeout(() => {
      if (!mounted || finished) return;

      finished = true;
      setLoading(false);
    }, MAX_WAIT * 1000);

    return () => {
      mounted = false;
      clearInterval(countdownInterval);
      clearTimeout(fallback);
    };
  }, []);

  if (loading) {
    return (
      <div className="px-5 py-8">
        <div className="relative flex min-h-[260px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-slate-900 px-6 text-center text-white">
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-blue-900/70 via-slate-900 to-indigo-950" />

          <div className="relative z-10">
            <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-4 border-white/20 border-t-white" />

            <h2 className="text-lg font-bold">
              Preparing your experience...
            </h2>

            <p className="mt-2 text-sm text-slate-300">
              Loading homepage highlights. Please wait.
            </p>

            <div className="mt-5 text-3xl font-extrabold tabular-nums">
              00:{String(countdown).padStart(2, "0")}
            </div>

            <p className="mt-1 text-xs text-slate-400">
              Getting things ready for you
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !cards.length) {
    return null;
  }

  return (
    <div className="p-5">
      <CardSlider
        cards={cards}
        duration={6.5}
        style="slide"
      />
    </div>
  );
}