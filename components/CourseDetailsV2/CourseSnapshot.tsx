interface CourseSnapshotProps {
  modulesCount: number;
  projectsCount: number;
  duration?: string;
}

export default function CourseSnapshot({
  modulesCount,
  projectsCount,
  duration,
}: CourseSnapshotProps) {
  return (
    // <div className="bg-white rounded-3xl border shadow-sm p-6">
    //     <div
    //       className="
    //   rounded-3xl
    //   border
    //   shadow-sm
    //   p-6
    //   bg-gradient-to-br
    //   from-[#F5F8FF]
    //   to-[#abb3c1]
    //   border-[#DCE7FF]
    // "
    //     >
    <div
      className="
rounded-3xl
p-6
bg-gradient-to-b
from-[#0E1845]
to-[#101B3D]
text-white
border
border-white/10
shadow-xl
"
    >
      <h3 className="font-bold text-lg mb-5">📊 Course Snapshot</h3>

      <div className="grid grid-cols-2 gap-4">
        {/* <div className="rounded-2xl border bg-orange-50 p-4 text-center"> */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4 text-center">
          <div className="text-3xl mb-2">📚</div>
          <div className="text-2xl font-bold">{modulesCount}</div>
          <div className="text-sm text-white/70">Modules</div>
        </div>

        {/* <div className="rounded-2xl border bg-blue-50 p-4 text-center"> */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4 text-center">
          <div className="text-3xl mb-2">🚀</div>
          <div className="text-2xl font-bold">{projectsCount}</div>
          <div className="text-sm text-white/70">Projects</div>
        </div>

        {/* <div className="rounded-2xl border bg-green-50 p-4 text-center"> */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4 text-center">
          <div className="text-3xl mb-2">🎯</div>
          <div className="text-sm font-semibold">Industry Training</div>
        </div>

        {/* <div className="rounded-2xl border bg-purple-50 p-4 text-center"> */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4 text-center">
          <div className="text-3xl mb-2">💻</div>
          <div className="text-sm font-semibold">Full Stack</div>
        </div>
        {/* {duration && (
          <div className="mt-4 rounded-2xl border bg-gray-50 p-4">
            <div className="flex items-center gap-3">
              <span className="text-xl">⏰</span>
              <div>
                <p className="text-xs text-gray-500">Course Duration</p>
                <p className="font-semibold">{duration ?? "6 months"}</p>
              </div>
            </div>
          </div>
        )} */}
      </div>
    </div>
  );
}
