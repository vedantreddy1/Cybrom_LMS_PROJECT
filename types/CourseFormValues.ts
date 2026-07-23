interface OverviewSection {
  heading: string;
  description: string;
}

interface ProjectItem {
  icon: string;
  label: string;
}

interface BenefitItem {
  icon: string;
  label: string;
}

interface ToolItem {
  name: string;
  media: string;
}

interface Duration {
  course: string;
  internship: string;
  total: string;
}

export interface CourseFormValues {
    _id?: string;
  selectedCourseId: string;
  title: string;
  bgColor: string;
  imageURL:string;
  page: string;
  program: string;
  subprogram: string;
  type: string;
  shortterm: string;
  duration: Duration;
  overview: { title: string; sections: OverviewSection[] };
  projectsAndCases: { title: string; items: ProjectItem[] };
  benefits: { title: string; items: BenefitItem[] };
  toolsAndTechnologies: { title: string; items: ToolItem[] };
}
