"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Pause, Play } from "lucide-react";
import WhyUsConnector from "./WhyUsConnector";

// type CardType = { _id: string; logo: string; description: string };
type CardType = {
  _id: string;
  logo: string;
  description: string;
};

const CARD_TITLES = [
  "Industry Experts",
  "Live Projects",
  "Placement Support",
  "Modern Infrastructure",
];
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
  // useEffect(() => {
  //   // Only attempt autoplay when this section is actually visible.
  //   // Otherwise, IntersectionObserver may immediately call `pause()` and trigger AbortError.
  //   if (!videoRef.current || firstVisitPlayed || !isInView) return;

  //   const timer = setTimeout(() => {
  //     try {
  //       if (!videoRef.current || !inViewRef.current) return;
  //       videoRef.current!.muted = true;
  //       safePlay(videoRef.current!);
  //       setFirstVisitPlayed(true);
  //     } catch {}
  //   }, 800);

  //   return () => clearTimeout(timer);
  // }, [firstVisitPlayed, isInView]);
useEffect(() => {
  if (!videoRef.current) return;

  videoRef.current.muted = true;

  safePlay(videoRef.current);
}, []);
  /* ------------------------------------------------
      STOP WHEN OUT OF SECTION — PLAY WHEN VISIBLE
  --------------------------------------------------*/
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;
        inViewRef.current = entry.isIntersecting;
        setIsInView(entry.isIntersecting);

        // if (!entry.isIntersecting) {
        //   // Avoid unnecessary pause calls (reduces play/pause race warnings)
        //   if (!videoRef.current.paused) videoRef.current.pause();
        // } else {
        //   if (userPlayed) {
        //     safePlay(videoRef.current);
        //   }
        // }
        if (!entry.isIntersecting) {
          videoRef.current.pause();
        } else {
          safePlay(videoRef.current);
        }
      },
      { threshold: 0.25 },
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
    // <section className="py-16" ref={sectionRef}>
    // <section className="relative overflow-hidden py-24">
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-28 bg-gradient-to-b from-white via-slate-50 to-white"
    >
      {/* Blue Glow */}
      <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-blue-200/40 blur-[170px]" />

      {/* Orange Glow */}
      <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-orange-200/40 blur-[180px]" />

      {/* Center Glow */}
      <div className="absolute left-1/2 top-1/2 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-100/50 blur-[220px]" />

      {/* Dot Pattern */}
      <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:26px_26px]" />

      {/* <div className="container relative mx-auto px-6 lg:px-30"> */}
      <div className="container relative mx-auto max-w-7xl px-6">
        <div className="absolute inset-0 pointer-events-none z-0">
          <WhyUsConnector />
        </div>
        {/* HEADING IMAGE */}
        {/* <div className="relative flex w-full h-28 sm:h-32 items-center justify-center mb-12">
          <Image
            src={data.whyusimg}
            alt="whyus-image"
            fill
            className="object-contain"
          />
        </div> */}
        <div className="text-center mb-20">
          <span className="text-slate-900 text-xl font-semibold tracking-widest uppercase">
            WHY CHOOSE CYBROM
          </span>

          <h2 className="mt-3 text-5xl font-extrabold text-gray-900">
            Learn.
            <span className="text-slate-900"> Build.</span>
            <span className="text-blue-600"> Get Hired.</span>
          </h2>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto text-lg">
            Learn from experienced mentors, build real-world projects and gain
            career-focused skills that prepare you for today's technology
            industry.
          </p>
        </div>
        {/* GRID */}
        <div
          className="grid grid-cols-1 lg:grid-cols-[320px_320px_320px]
justify-center gap-10 lg:gap-14"
        >
          {/* LEFT TWO CARDS */}
          {/* <div className="grid grid-cols-2 md:grid-cols-1 gap-4 order-1"> */}
          {/* <div className="grid grid-cols-1 gap-4"> */}
          <div className="flex flex-col items-start gap-6">
            {data.cards.slice(0, 2).map((card, index) => (
              <div
                key={card._id}
                //                 className="p-4 rounded-3xl shadow-lg
                // hover:shadow-2xl
                // transition-all
                // duration-300
                // hover:-translate-y-2 bg-blue-50 min-h-[140px]"
                className="
group
relative
rounded-[28px]
bg-white/90
border
max-w-[320px]
w-full
border-white
p-6
min-h-[215px]
shadow-lg
hover:shadow-[0_25px_60px_rgba(59,130,246,.22)]
hover:-translate-y-2
transition-all
duration-500
z-20
"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-500 via-blue-500 to-indigo-500" />

                <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-orange-100 blur-3xl opacity-50" />
                {/* <Image src={card.logo} alt="icon" width={80} height={80} /> */}
                {/* <div className="flex justify-center mb-5">
                  <Image
                    src={card.logo}
                    alt="icon"
                    width={80}
                    height={80}
                    className="rounded-xl"
                  />
                </div>
                <p className="text-gray-700 mt-2 text-sm">{card.description}</p> */}
                <div className="flex justify-center">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-xl group-hover:scale-105 transition duration-500">
                    <Image
                      src={card.logo}
                      alt="icon"
                      width={112}
                      height={112}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                  </div>
                </div>

                <h3 className="mt-6 text-lg font-bold text-center text-slate-900">
                  {CARD_TITLES[index]}
                </h3>

                {/* <p className="mt-3 text-center text-slate-600 leading-7 line-clamp-3"> */}
                <p className="mt-4 text-center text-sm leading-6 text-slate-600 max-w-[240px] mx-auto line-clamp-6">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          {/* VIDEO MIDDLE */}
          {/* <div className="flex justify-center order-2"> */}
          {/* <div className="flex justify-center items-center order-2"> */}
          <div className="flex items-center justify-center">
            <div
              className="relative
w-[300px]
sm:w-[340px]
lg:w-[280px]
rounded-[36px]
overflow-hidden
border-[10px]
border-white
bg-white
z-20
shadow-[0_40px_120px_rgba(59,130,246,.35)]"
            >
              <div className="absolute left-4 top-4 z-30 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold shadow">
                🎥 Campus Tour
              </div>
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
    muted
    autoPlay
    loop
                preload="auto"
                // poster={data.whyusimg}
                poster="/images/why-us-poster.jpg"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full aspect-[6/10] object-cover"
              />

              {/* DETAILS */}
              {/* <div className="w-full p-2 text-start text-sm bg-[#2D2D2D]"> */}
              <div className="bg-white p-5 border-t">
                <section className="flex items-center justify-between">
                  <div>
                    <h2 className="text-slate-900 font-bold text-sm">
                      {data.title}
                    </h2>
                    <h2 className="text-slate-500 text-xs">
                      {data.description}
                    </h2>
                  </div>
                  <div className="h-7 w-7 flex items-center justify-center font-bold rounded-full bg-blue-600 text-white text-[10px]">
                    {formatTime(currentTime, duration)}
                  </div>
                </section>
              </div>
            </div>
          </div>

          {/* RIGHT TWO CARDS */}
          {/* <div className="grid grid-cols-2 md:grid-cols-1 gap-4 order-3"> */}
          {/* <div className="grid grid-cols-1 gap-4"> */}
          <div className="flex flex-col items-end gap-6">
            {data.cards.slice(2, 4).map((card, index) => (
              <div
                key={card._id}
                //                 className="p-4 rounded-3xl shadow-lg
                // hover:shadow-2xl
                // transition-all
                // duration-300
                // hover:-translate-y-2 bg-blue-50 min-h-[140px]"
                className="
group
relative
overflow-hidden
rounded-[28px]
bg-white/90
max-w-[320px]
w-full
backdrop-blur-xl
border
border-white
min-h-[215px]
p-6
shadow-lg
hover:shadow-[0_25px_60px_rgba(59,130,246,.22)]
hover:-translate-y-2
z-20
transition-all
duration-500"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-500 via-blue-500 to-indigo-500" />

                <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-orange-100 blur-3xl opacity-50" />
                {/* <Image
                  src={card.logo}
                  alt="icon"
                  width={80}
                  height={80}
                  sizes="80px"
                /> */}
                {/* <div className="flex justify-center mb-5">
                  <Image
                    src={card.logo}
                    alt="icon"
                    width={110}
                    height={110}
                    className="rounded-xl"
                  />
                </div>
                <p className="text-gray-700 mt-2 text-sm">{card.description}</p> */}
                <div className="flex justify-center">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-xl group-hover:scale-105 transition duration-500">
                    <Image
                      src={card.logo}
                      alt="icon"
                      width={112}
                      height={112}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                  </div>
                </div>

                <h3 className="mt-6 text-lg font-bold text-center text-slate-900">
                  {CARD_TITLES[index + 2]}
                </h3>

                {/* <p className="mt-3 text-center text-slate-600 leading-7 line-clamp-3"> */}
                <p className="mt-4 text-center text-sm leading-6 text-slate-600 max-w-[240px] mx-auto line-clamp-3">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
