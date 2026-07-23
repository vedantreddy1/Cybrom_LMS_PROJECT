"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Pause, Play } from "lucide-react";

type CardType = { _id: string; logo: string; description: string };
type WhyUsType = {
  _id: string;
  whyusimg: string;
  cards: CardType[];
  videourl: string;
  title: string;
  description: string;
};

export default function WhyUsClient({ data }: { data: WhyUsType | null }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inViewRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [firstVisitPlayed, setFirstVisitPlayed] = useState(false);
  const [userPlayed, setUserPlayed] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  if (!data) return null;

  const safePlay = (video: HTMLVideoElement) => {
    const p = video.play();
    if (p && typeof (p as Promise<unknown>).catch === "function") {
      p.catch((err: any) => {
        // Common when `play()` is immediately followed by `pause()` (visibility change / user action)
        if (err?.name === "AbortError") return;
        // Autoplay can also be blocked by the browser
        if (err?.name === "NotAllowedError") return;
        console.warn("Video play() failed:", err);
      });
    }
  };

  /* ------------------------------------------------
      AUTOPLAY ONLY ONCE ON FIRST VISIT
  --------------------------------------------------*/
  useEffect(() => {
    // Only attempt autoplay when this section is actually visible.
    // Otherwise, IntersectionObserver may immediately call `pause()` and trigger AbortError.
    if (!videoRef.current || firstVisitPlayed || !isInView) return;

    const timer = setTimeout(() => {
      try {
        if (!videoRef.current || !inViewRef.current) return;
        videoRef.current!.muted = true;
        safePlay(videoRef.current!);
        setFirstVisitPlayed(true);
      } catch {}
    }, 800);

    return () => clearTimeout(timer);
  }, [firstVisitPlayed, isInView]);

  /* ------------------------------------------------
      STOP WHEN OUT OF SECTION — PLAY WHEN VISIBLE
  --------------------------------------------------*/
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;
        inViewRef.current = entry.isIntersecting;
        setIsInView(entry.isIntersecting);

        if (!entry.isIntersecting) {
          // Avoid unnecessary pause calls (reduces play/pause race warnings)
          if (!videoRef.current.paused) videoRef.current.pause();
        } else {
          if (userPlayed) {
            safePlay(videoRef.current);
          }
        }
      },
      { threshold: 0.6 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, [userPlayed]);

  /* ------------------------------------------------
      BUTTON HANDLERS
  --------------------------------------------------*/

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
    } else {
      safePlay(videoRef.current);
      setUserPlayed(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) setDuration(videoRef.current.duration);
  };

  const formatTime = (time: number, duration: number) => {
    const remaining = Math.max(duration - time, 0);
    const seconds = Math.floor(remaining % 60);
    return `${seconds < 10 ? `0${seconds}` : seconds}`;
  };

  return (
    <section className="py-16" ref={sectionRef}>
      <div className="container mx-auto px-6 lg:px-30">
        {/* HEADING IMAGE */}
        <div className="relative flex w-full h-28 sm:h-32 items-center justify-center mb-12">
          <Image
            src={data.whyusimg}
            alt="whyus-image"
            fill
            className="object-contain"
          />
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {/* LEFT TWO CARDS */}
          <div className="grid grid-cols-2 md:grid-cols-1 gap-4 order-1">
            {data.cards.slice(0, 2).map((card) => (
              <div
                key={card._id}
                className="p-4 rounded-xl shadow bg-white min-h-[140px]"
              >
                <Image src={card.logo} alt="icon" width={40} height={40} />
                <p className="text-gray-700 mt-2 text-sm">{card.description}</p>
              </div>
            ))}
          </div>

          {/* VIDEO MIDDLE */}
          <div className="flex justify-center order-2">
            <div
              className="relative w-[230px] sm:w-[250px] md:w-[260px] lg:w-[300px]
              rounded-xl overflow-hidden border-4 border-[#2D2D2D]"
            >
              {/* MUTE BUTTON (TOP MOST) */}
              <button
                onClick={toggleMute}
                className="absolute z-30 right-2 top-2 text-gray-200"
              >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>

              {/* PLAY / PAUSE BUTTON */}
              <button
                onClick={togglePlay}
                className="absolute inset-0 z-10 flex items-center justify-center"
              >
                {isPlaying ? (
                  <Pause
                    size={55}
                    className="opacity-0 hover:opacity-100 transition"
                  />
                ) : (
                  <Play size={55} className="text-white opacity-80" />
                )}
              </button>

              {/* VIDEO */}
              <video
                ref={videoRef}
                src={data.videourl}
                playsInline
                preload="metadata"
                poster={data.whyusimg}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full aspect-[3/3] object-cover"
              />

              {/* DETAILS */}
              <div className="w-full p-2 text-start text-sm bg-[#2D2D2D]">
                <section className="flex items-center justify-between">
                  <div>
                    <h2 className="text-orange-500 font-bold text-sm">
                      {data.title}
                    </h2>
                    <h2 className="text-gray-300 text-xs">
                      {data.description}
                    </h2>
                  </div>
                  <div className="h-7 w-7 flex items-center justify-center font-bold rounded-full bg-[#161616] text-white text-[10px]">
                    {formatTime(currentTime, duration)}
                  </div>
                </section>
              </div>
            </div>
          </div>

          {/* RIGHT TWO CARDS */}
          <div className="grid grid-cols-2 md:grid-cols-1 gap-4 order-3">
            {data.cards.slice(2, 4).map((card) => (
              <div
                key={card._id}
                className="p-4 rounded-xl shadow bg-white min-h-[140px]"
              >
                <Image
                  src={card.logo}
                  alt="icon"
                  width={40}
                  height={40}
                  sizes="40px"
                />
                <p className="text-gray-700 mt-2 text-sm">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
