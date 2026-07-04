"use client";

import { useEffect, useRef, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Play, Pause } from "lucide-react";

interface VideoSection {
  _id: string;
  title: string;
  subTitle: string;
  videoUrl: string;
  label: string;
  thumbnailUrl: string;
}

export default function VirtualTourPage() {
  const [videos, setVideos] = useState<VideoSection[]>([]);
  const [loading, setLoading] = useState(true);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [visibleSections, setVisibleSections] = useState<string[]>([]);
  const [pausedSections, setPausedSections] = useState<string[]>([]);

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  // ✅ Fetch videos once
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await fetch(`${api}/api/firstpage/video-sections`, {
          cache: "no-store",
        });
        const json = await res.json();
        const data = Array.isArray(json) ? json : [json];
        setVideos(data);
      } catch (error) {
        console.error("Failed to fetch videos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, [api]);

  // 🧭 Observe when sections become visible
  useEffect(() => {
    if (!videos.length) return;

    // Delay slightly so refs exist
    const timeout = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const id = entry.target.getAttribute("data-id");
            if (!id) return;
            if (entry.isIntersecting) {
              setVisibleSections((prev) =>
                prev.includes(id) ? prev : [...prev, id]
              );
            } else {
              setVisibleSections((prev) => prev.filter((v) => v !== id));
            }
          });
        },
        { threshold: 0.5 }
      );

      Object.values(sectionRefs.current).forEach(
        (el) => el && observer.observe(el)
      );

      return () => observer.disconnect();
    }, 200);

    return () => clearTimeout(timeout);
  }, [videos]);

  // ▶️ Auto play/pause when visible
  useEffect(() => {
    videos.forEach((video) => {
      const el = videoRefs.current[video._id];
      if (!el) return;
      if (
        visibleSections.includes(video._id) &&
        !pausedSections.includes(video._id)
      ) {
        el.play().catch(() => { }); // prevent DOMException
      } else {
        el.pause();
      }
    });
  }, [visibleSections, pausedSections, videos]);

  if (loading) {
    return (
      <section className="w-full h-screen flex items-center justify-center bg-black">
        <Skeleton className="h-64 w-96" />
      </section>
    );
  }

  return (
    <section className="w-full bg-black overflow-hidden">
      {videos.map((video) => {
        const isVisible = visibleSections.includes(video._id);
        const isPaused = pausedSections.includes(video._id);

        const togglePause = () => {
          setPausedSections((prev) =>
            prev.includes(video._id)
              ? prev.filter((v) => v !== video._id)
              : [...prev, video._id]
          );
        };

        return (
          <div
            key={video._id}
            ref={(el) => {
              sectionRefs.current[video._id] = el;
            }}
            data-id={video._id}
            className="relative w-full flex justify-center items-center overflow-hidden"
          >
            <div className="relative w-full aspect-video sm:aspect-[18/9] overflow-hidden">
              <video
                ref={(el) => {
                  if (el) videoRefs.current[video._id] = el;
                }} src={"/videos/cybromhero.mp4"}
                muted
                loop
                playsInline
                preload="auto"
                onClick={togglePause}
                className="absolute inset-0 w-full h-full object-cover cursor-pointer"
              />
            </div>

            {/* Overlay controls */}
            {(!isVisible || isPaused) && (
              <div
                className="absolute inset-0 flex items-center justify-center bg-black/30 text-white cursor-pointer z-20"
                onClick={togglePause}
              >
                {isPaused ? (
                  <Play className="w-12 h-12 md:w-16 md:h-16 text-white" />
                ) : (
                  <Pause className="w-12 h-12 md:w-16 md:h-16 text-white" />
                )}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
