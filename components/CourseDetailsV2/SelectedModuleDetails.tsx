import MasterGrid from "./MasterGrid";
import ProjectsSection from "./ProjectSection";
import CareerOutcomes from "./CareerOutcomes";
import HighlightsSection from "./HighlightsSection";

interface SelectedModuleDetailsProps {
  module: any;
  moduleIndex?: number;
}

export default function SelectedModuleDetails({
  module,
  moduleIndex = 0,
}: SelectedModuleDetailsProps) {
  if (!module) return null;

  return (
    <div className="space-y-8">
      {/* MODULE HEADER */}
      {/* <div className="rounded-3xl border bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-orange-500 px-3 py-2 text-sm font-bold text-white">
            {String(moduleIndex + 1).padStart(2, "0")}
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">{module.title}</h2>

            <p className="text-sm text-slate-500">
              {module.duration?.value || 0} {module.duration?.unit || ""}
            </p>
          </div>
        </div>

        {module.shortDescription && (
          <p className="mt-4 text-sm leading-6 text-slate-600">
            {module.shortDescription}
          </p>
        )}
      </div> */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-orange-500 to-orange-400 p-6 text-white shadow-xl">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute bottom-0 left-0 h-24 w-24 rounded-full bg-black/10 blur-2xl" />

        <div className="relative z-10">
          <div className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
            MODULE {String(moduleIndex + 1).padStart(2, "0")}
          </div>

          <h2 className="mt-4 text-2xl font-bold leading-tight">
            {module.mainHeading}
          </h2>

          <div className="mt-3 flex flex-wrap gap-2">
            {/* <span className="rounded-full bg-white/15 px-3 py-1 text-sm">
              ⏰ {module.duration?.value || 0} {module.duration?.unit || ""}
            </span> */}

            {/* <span className="rounded-full bg-white/15 px-3 py-1 text-sm">
              🚀 Job Ready Training
            </span>*/}
          </div>
          {/* {module.mainHeading && (
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-medium backdrop-blur-sm">
                {module.mainHeading}
              </span>
            </div>
          )} */}

          {module.shortDescription && (
            <p className="mt-4 text-sm leading-6 text-white/90">
              {module.shortDescription}
            </p>
          )}
        </div>
      </div>
      {/* WHAT YOU'LL LEARN */}
      {module.technologies?.length > 0 && (
        <MasterGrid
          title={
            module.topics?.length
              ? "Technologies You'll Master"
              : "What You'll Learn"
          }
          items={[...(module.technologies || []), ...(module.topics || [])]}
        />
      )}

      {/* TOOLS */}
      {module.tools?.length > 0 && (
        <MasterGrid title="Tools You'll Master" items={module.tools} />
      )}

      {/* PROJECTS */}
      {/* {module.projects?.length > 0 && (
        <ProjectsSection projects={module.projects} />
      )} */}

      {/* CAREERS */}
      {/* {module.careerOutcomes?.length > 0 && (
        <CareerOutcomes careers={module.careerOutcomes} />
      )} */}

      {/* HIGHLIGHTS */}
      {/* {module.highlights?.length > 0 && (
        <HighlightsSection highlights={module.highlights} />
      )} */}
    </div>
  );
}
