"use client"

import React, { useEffect, useMemo, useState } from "react"
import {
  motion,
  useAnimation,
  useMotionValue,
} from "motion/react"
import Image from "next/image"

const IMGS = [
  "/images/home_ring/Certification_distribution.webp",
  "/images/home_ring/Cricket_tournament.webp",
  "/images/home_ring/Diwali_Celebrations.webp",
  "/images/home_ring/Holi_Celebration.webp",
  "/images/home_ring/Culture_Day.webp",
  "/images/home_ring/Hackathon.webp",
  "/images/home_ring/picnic.webp",
  "/images/home_ring/Independence_Dayjpg.webp",
]

interface RollingGalleryProps {
  autoplay?: boolean
  pauseOnHover?: boolean
  images?: string[]
}

export default function RollingGallery({
  autoplay = true,
  pauseOnHover = true,
  images = [],
}: RollingGalleryProps) {
  const galleryImages = images.length ? images : IMGS

  const [mounted, setMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setMounted(true)
    const resize = () => setIsMobile(window.innerWidth <= 640)
    resize()
    window.addEventListener("resize", resize)
    return () => window.removeEventListener("resize", resize)
  }, [])

  /* 🔥 PERFECT GEOMETRY — NO GAPS */
  const { displayImages, faceWidth, radius, cylinderWidth, spinDuration } =
    useMemo(() => {
      const mobile = isMobile
      const imgs = mobile ? galleryImages.slice(0, 6) : galleryImages

      const IMAGE_WIDTH = mobile ? 140 : 230
      const BORDER = 6
      const FACE_WIDTH = IMAGE_WIDTH + BORDER
      const count = imgs.length
      const circumference = FACE_WIDTH * count

      return {
        displayImages: imgs,
        faceWidth: FACE_WIDTH,
        radius: circumference / (2 * Math.PI),
        cylinderWidth: circumference,
        spinDuration: mobile ? 36 : 22,
      }
    }, [galleryImages, isMobile])

  const rotation = useMotionValue(0)
  const controls = useAnimation()

  const startSpin = (angle: number) => {
    controls.start({
      rotateY: [angle, angle - 360],
      transition: {
        duration: spinDuration,
        ease: "linear",
        repeat: Infinity,
      },
    })
  }

  useEffect(() => {
    if (!mounted) return
    autoplay ? startSpin(rotation.get()) : controls.stop()
  }, [autoplay, mounted])

  if (!mounted) return null

  return (
    <div className="relative w-full overflow-hidden">
      <div className="flex items-center justify-center [perspective:1600px]">
        <motion.div
          animate={controls}
          onMouseEnter={() => autoplay && pauseOnHover && controls.stop()}
          onMouseLeave={() =>
            autoplay && pauseOnHover && startSpin(rotation.get())
          }
          style={{
            rotateY: rotation,
            width: cylinderWidth,
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
          className="relative flex h-[200px] items-center justify-center"
        >
          {displayImages.map((url, i) => (
            <div
              key={i}
              className="absolute flex items-center justify-center"
              style={{
                width: faceWidth,
                transform: `rotateY(${(360 / displayImages.length) * i}deg) translateZ(${radius}px)`,
              }}
            >
              {/* <img
                src={url}
                alt="gallery"
                className="
                  h-[90px] w-[140px]
                  md:h-[110px] md:w-[230px]
                  rounded-[14px]
                  border-[3px] border-white
                "
              /> */}
              <Image
                src={url}
                alt="gallery"
                width={230}
                height={110}
                sizes="(max-width:768px) 140px, 230px"
                className="
    h-[90px] w-[140px]
    md:h-[110px] md:w-[230px]
    rounded-[14px]
    border-[3px] border-white
  "
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
