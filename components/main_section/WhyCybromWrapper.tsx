'use client';

import dynamic from 'next/dynamic';

const Why_Cybrom = dynamic(() => import('@/components/main_section/whycybrom'), {
  ssr: false,
  loading: () => (
    <div className="min-h-[400px] w-full flex flex-col gap-6 p-6 animate-pulse">
      <div className="h-6 w-1/3 bg-gray-700 rounded"></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-[250px] bg-gray-800 rounded-xl shadow-md flex flex-col justify-center items-center space-y-4"
          >
            <div className="h-24 w-24 bg-gray-700 rounded-full"></div>
            <div className="h-4 w-3/4 bg-gray-700 rounded"></div>
            <div className="h-3 w-1/2 bg-gray-700 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  ),
});

export default function WhyCybromWrapper() {
  return <Why_Cybrom />;
}
