

"use client";

interface CourseHeroV2Props {
  title: string;
  description: string;
  imageURL?: string;
  duration?: string;
  projectsCount?: number;
}

export const CourseHeroV2 = ({
  title,
  description,
  imageURL,
  duration,
  projectsCount = 0,
}: CourseHeroV2Props) => {
  return (
    <section
      className="
        relative
        min-h-[340px]
        overflow-hidden
        rounded-[24px]
        bg-transparent
        text-white
        sm:min-h-[370px]
        lg:min-h-[410px]
        lg:rounded-[32px]
      "
    >
      {/* =====================================================
          SUBTLE HERO GLOW
          The actual course banner/artwork is handled by
          CourseUIV2, so this component stays content-focused.
          ===================================================== */}
      {/* <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-32
          -top-32
          h-[360px]
          w-[360px]
          rounded-full
          bg-[#24378A]/25
          blur-[100px]
        "
      /> */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -bottom-40
          left-1/3
          h-[300px]
          w-[300px]
          rounded-full
          bg-[#4B5FC4]/10
          blur-[100px]
        "
      />

      {/* =====================================================
          CONTENT
          ===================================================== */}
      <div
        className="
          relative
          z-10
          flex
          min-h-[340px]
          flex-col
          justify-center
          px-5
          py-8
          sm:min-h-[370px]
          sm:px-8
          sm:py-10
          lg:min-h-[410px]
          lg:px-11
          lg:py-12
        "
      >
        {/* Badge */}
        <div className="mb-4 w-fit sm:mb-5">
          <span
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-white/15
              bg-white/[0.07]
              px-3.5
              py-1.5
              text-xs
              font-medium
              text-white/90
              shadow-sm
              backdrop-blur-md
              sm:px-4
              sm:py-2
              sm:text-sm
            "
          >
            <span aria-hidden="true">🚀</span>
            Job Ready Training
          </span>
        </div>

        {/* Title + description */}
        <div className="max-w-[680px]">
          <h1
            className="
              text-[26px]
              font-extrabold
              leading-[1.08]
              tracking-tight
              text-white
              sm:text-4xl
              lg:text-[40px]
              xl:text-[44px]
            "
          >
            {title}
          </h1>

          <p
            className="
              mt-4
              max-w-[620px]
              text-sm
              leading-6
              text-white/75
              sm:mt-5
              sm:text-base
              sm:leading-7
              lg:text-lg
            "
          >
            {description}
          </p>
        </div>

        {/* =================================================
            STATS
            ================================================= */}
        <div
          className="
            mt-6
            grid
            max-w-[680px]
            grid-cols-2
            gap-2.5
            sm:mt-7
            sm:grid-cols-3
            sm:gap-3
          "
        >
          {/* Rating */}
          <div
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/[0.07]
              px-3
              py-3
              shadow-[0_10px_30px_rgba(0,0,0,0.12)]
              backdrop-blur-md
              sm:px-4
              sm:py-3.5
            "
          >
            <div className="text-base sm:text-lg font-bold" aria-hidden="true">
              ⭐ 4.8 Rating
            </div>

            {/* <div className="mt-1 text-base font-bold sm:text-lg">4.5/5</div>

            <div className="text-[11px] text-white/55 sm:text-xs">Rating</div> */}
          </div>

          {/* Projects */}
          <div
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/[0.07]
              px-3
              py-3
              shadow-[0_10px_30px_rgba(0,0,0,0.12)]
              backdrop-blur-md
              sm:px-4
              sm:py-3.5
            "
          >
            <div className="text-base sm:text-lg" aria-hidden="true">
              📁 {projectsCount} Projects
            </div>

            {/* <div className="mt-1 text-base font-bold sm:text-lg">
              {projectsCount}
            </div>

            <div className="text-[11px] text-white/55 sm:text-xs">Projects</div> */}
          </div>

          {/* Duration / Placement */}
          <div
            className="
              col-span-2
              rounded-2xl
              border
              border-white/10
              bg-white/[0.07]
              px-3
              py-3
              shadow-[0_10px_30px_rgba(0,0,0,0.12)]
              backdrop-blur-md
              sm:col-span-1
              sm:px-4
              sm:py-3.5
            "
          >
            <div className="text-base sm:text-lg font-bold" aria-hidden="true">
              ⏱️ {"Flexible"}
            </div>

            {/* <div className="mt-1 truncate text-base font-bold sm:text-lg">
              {"Flexible"}
            </div> */}

            {/* <div className="text-[11px] text-white/55 sm:text-xs">
              Course Duration
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};