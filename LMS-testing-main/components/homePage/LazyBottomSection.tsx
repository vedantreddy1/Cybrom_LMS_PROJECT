"use client";

import dynamic from "next/dynamic";
import { useInView } from "react-intersection-observer";
import { Suspense, useState, useEffect } from "react";

// ✅ Dynamic imports with SSR ON
const StudentMarqueePage = dynamic(
  () => import("@/app/admin/homepage/student-list/page"),
  {
    loading: () => (
      <div className="h-[300px] flex items-center justify-center text-white">
        Loading Students...
      </div>
    ),
  }
);

const NewsServer = dynamic(() => import("@/components/homePage/NewsServer"), {
  loading: () => (
    <div className="h-[200px] flex items-center justify-center text-white">
      Loading News...
    </div>
  ),
});

export default function LazyBottomSection() {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    if (inView && !hasLoaded) setHasLoaded(true);
  }, [inView, hasLoaded]);

  return (
    <div ref={ref} className="min-h-[400px] bg-[#0F1C25] text-white">
      <Suspense
        fallback={
          <div className="h-[300px] flex items-center justify-center text-white">
            Preparing content...
          </div>
        }
      >
        {hasLoaded ? (
          <>
            <StudentMarqueePage />
            <NewsServer />
          </>
        ) : (
          <div className="h-[400px] flex flex-col items-center justify-center">
            <p className="text-gray-400">Scroll to load more content...</p>
          </div>
        )}
      </Suspense>
    </div>
  );
}
