interface CourseRoadmapProps {
  courses: any[];
  activeIndex: number;
}

export default function CourseRoadmap({
  courses,
  activeIndex,
}: CourseRoadmapProps) {
  if (!courses?.length) return null;

  return (
    // <div className="bg-white rounded-3xl border shadow-sm p-6">
    <div
      className="
  rounded-3xl
  border
  shadow-sm
  p-6
  bg-gradient-to-br
  from-[#F5F8FF]
  to-[#abb3c1]
  border-[#DCE7FF]
"
    >
      <h3 className="text-lg font-bold mb-6">🗺️ Course Roadmap</h3>

      <div className="space-y-5">
        {courses.map((course, index) => (
          <div key={course._id || index} className="flex items-start gap-4">
            {/* Timeline */}
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  index === activeIndex
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {index + 1}
              </div>

              {index !== courses.length - 1 && (
                <div
                  className={`w-[2px] h-12 mt-2 ${
                    index < activeIndex ? "bg-orange-500" : "bg-gray-200"
                  }`}
                />
              )}
            </div>

            {/* Content */}
            <div
              className={`
    flex-1
    rounded-xl
    p-3
    transition-all
    ${index === activeIndex ? "bg-orange-50 border border-orange-200" : ""}
  `}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`
      text-xs
      px-2
      py-1
      rounded-full
      ${
        index === activeIndex
          ? "bg-orange-100 text-orange-700"
          : "bg-gray-100 text-gray-600"
      }
    `}
                >
                  Module {index + 1}
                </span>
              </div>

              <h4
                className={`font-semibold mt-2 ${
                  index === activeIndex ? "text-orange-600" : "text-gray-800"
                }`}
              >
                {course.title}
              </h4>
              <span className="inline-block mt-2 text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                ⏰ {course.duration?.value || 0} {course.duration?.unit || ""}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
