"use client";

import React from "react";
import { Timeline } from "@/components/ui/timelineintegrated";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CareerSection from "./newsection";
import BentoPageUi from "@/components/integrated/bento/bentoui";
import BentoStatic from "@/components/integrated/bento/bentoStaticUi";

/* ===================== TYPES ===================== */

interface CarouselItem {
  _id: string;
  title: string;
  image: string;
  description: string;
}

interface Year {
  _id: string;
  yearNumber: number;
  yearName: string;
  description: string;
  skills: string[];
  technologies: string[];
  carousel: CarouselItem[];
}

interface Curriculum {
  _id: string;
  curriculumName: string;
  durations: Year[];
}

/* ===================== COMPONENT ===================== */

export default function CurriculumClient({
  curriculum,
}: {
  curriculum: Curriculum;
}) {
  const data = curriculum.durations.map((year) => ({
    id: year._id,
    title: (
      <div>
        <span className="font-bold">Year {year.yearNumber}</span>
        <div className="text-sm">{year.yearName}</div>
      </div>
    ),
    content: (
      <Card className="p-4 w-full shadow-md">
        <CardHeader className="pb-1">
          <CardTitle>{year.yearName}</CardTitle>
          <p className="text-sm text-neutral-600">
            {year.description}
          </p>
        </CardHeader>

        <CardContent>
          {/* Skills */}
          <div className="mt-3">
            <h4 className="font-semibold">Skills</h4>
            <div className="flex gap-1 flex-wrap mt-1">
              {year.skills.map((skill) => (
                <Badge key={skill} variant="outline">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div className="mt-3">
            <h4 className="font-semibold">Technologies</h4>
            <div className="flex gap-1 flex-wrap mt-1">
              {year.technologies.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Carousel */}
          <div className="mt-4">
            {year.carousel.length === 0 ? (
              <p className="text-sm text-neutral-500">
                No items available.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {year.carousel.map((item) => (
                  <div
                    key={item._id}
                    className="bg-white rounded-lg shadow-md overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-40 w-full object-cover"
                    />
                    <div className="p-3">
                      <h4 className="font-medium mt-2">
                        {item.title}
                      </h4>
                      <p className="text-sm text-neutral-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    ),
  }));

  return (
    <> <div className="w-full flex justify-center py-10">
      <div className="w-[80%]">
        <h1 className="text-center text-3xl font-bold mb-10">
          {curriculum.curriculumName} Timeline
        </h1>

        <Timeline data={data} />

      </div>
    </div>
    
     <BentoPageUi />
     <CareerSection />
     

      <BentoStatic />

    </>

  );
}
