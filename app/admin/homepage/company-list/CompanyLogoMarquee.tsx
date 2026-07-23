"use client";

import Marquee from "react-fast-marquee";
import Image from "next/image";

type StudentPlacement = {
  _id: string;
  studentname: string;
  companylogo: string;
};

export default function CompanyLogoMarqueeClient({
  students,
}: {
  students: StudentPlacement[];
}) {
  if (!students?.length) {
    return (
      <div className="flex justify-center items-center h-[50vh] text-gray-400">
        No company logos found.
      </div>
    );
  }

  return (
    <section className=" overflow-hidden">
      <Marquee speed={60} gradient={false} pauseOnHover>
        <div className="flex gap-8 items-center">
          {students.map((student) => (
            <div
              key={student._id}
              className="w-[150px] h-[80px] flex items-center justify-center bg-gray-100 rounded-xl overflow-hidden"
            >
              <Image
                src={student.companylogo}
                alt={student.studentname}
                width={150}
                height={80}
                loading="lazy"
                className="object-contain w-full h-full"
              />
            </div>
          ))}
        </div>
      </Marquee>
    </section>
  );
}
