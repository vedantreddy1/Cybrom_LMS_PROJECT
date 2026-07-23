interface CourseHeroV2Props {
  title: string;
  description: string;
  imageURL?: string;
  imageBanner?:string

  duration?: string;
  projectsCount?: number;
}
export const CourseHeroV2 = ({
  title,
  description,
  imageURL,
  imageBanner,
  duration,
  projectsCount,
}: CourseHeroV2Props) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1026] via-[#101B45] to-[#1A2B6B] text-white">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-orange-500/20 blur-[120px]" />

      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-400/20 blur-[120px]" />
      {/* <div className="grid lg:grid-cols-2 gap-10 p-10"> */}
      {/* <div className="grid lg:grid-cols-2 gap-10 items-center px-8 py-6"> */}
      {/* <div className="grid lg:grid-cols-2 gap-8 items-center px-8 py-5"> */}
      <div
        className="
  grid
  lg:grid-cols-2
  gap-6
  items-center
  px-4
  py-5
  lg:px-8
  "
      >
        <div className="space-y-4">
          <h1 className="text-3xl lg:text-4xl font-bold leading-tight">
            {title}
          </h1>

          <p className="text-sm lg:text-base text-white/80 max-w-xl">
            {description}
          </p>

          {/* <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6 "> */}
          {/* <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mt-4"> */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
            {/* <div className="rounded-xl bg-white/10 backdrop-blur p-3"> */}
            <div className="rounded-xl bg-white/10 backdrop-blur p-3">
              <div className="text-xl">⭐</div>
              <div className="mt-2 text-lg font-semibold">4.9</div>
              <div className="text-sm text-white/70">Rating</div>
            </div>

            {/* <div className="rounded-xl bg-white/10 backdrop-blur p-3"> */}
            <div className="rounded-xl bg-white/10 backdrop-blur p-3">
              <div className="text-xl">⏰</div>
              <div className="mt-2 text-lg font-semibold">
                { "100 hrs"}
              </div>
              <div className="text-sm text-white/70">Duration</div>
            </div>

            {/* <div className="rounded-xl bg-white/10 backdrop-blur p-3"> */}
            <div className="rounded-xl bg-white/10 backdrop-blur p-3">
              <div className="text-xl">📁</div>
              <div className="mt-2 text-lg font-semibold">
                {projectsCount || 0}
              </div>
              <div className="text-sm text-white/70">Projects</div>
            </div>

            {/* <div className="rounded-xl bg-white/10 backdrop-blur p-3"> */}
            <div className="rounded-xl bg-white/10 backdrop-blur p-3">
              <div className="text-xl">🎯</div>
              <div className="mt-2 text-lg font-semibold">100%</div>
              <div className="text-sm text-white/70">Placement Support</div>
            </div>
          </div>
        </div>
        {/* <div className="flex justify-center"> */}
        <div className="order-first lg:order-last flex justify-center">
          {(imageBanner || imageURL) && (
            <img
              src={imageBanner || imageURL}
              alt={title}
              className="
      w-full
      max-h-[220px]
      rounded-xl
      mx-auto
      object-contain
      drop-shadow-2xl
    "
            />
          )}
        </div>
      </div>
    </div>
  );
};
