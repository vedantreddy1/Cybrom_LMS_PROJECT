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

export interface CourseDetails {
    _id?: string;
  selectedCourseId: string;
  title: string;
  imageURL: string;
  imageBanner:string;
  mainHeading: string;
  colorCode: string;
  page: string;
  program: string;
  subprogram: string;
  type: string;
  shortterm: string;

  overview: { title: string; sections: OverviewSection[] };
  projectsAndCases: { title: string; items: ProjectItem[] };
 
}
