// lib/nav.ts
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  ListTree,
  Home,
  GraduationCap,
  Video,
  BookOpen,
  Building2,
  Award,
  Brain,
  UserCircle,
  Megaphone,
  CheckCircle,
  HelpCircle,
  Quote,
  Star,
  MonitorSmartphone,
} from "lucide-react";

export const adminNavLinks = [
  {
    title: "Dashboard",
    permission: "dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Users Table",
    permission: "users",
    href: "/admin/users",
    icon: LayoutDashboard,
  },
  {
    title: "Programs",
    permission: "programs",
    icon: FolderKanban,

    children: [
      { title: "All Programs", href: "/admin/programs", icon: ListTree },
      {
        title: "Create Program",
        href: "/admin/programs/create",
        icon: ListTree,
      },
      {
        title: "Short Term Programs",
        href: "/admin/programs/short-term-section",
        icon: ListTree,
      },
    ],
  },
  {
    title: "Media",
    icon: FolderKanban,
    permission: "media",
    children: [
      { title: "All Media", href: "/admin/media/ui", icon: ListTree },
      {
        title: "Create Media",
        href: "/admin/media/createMedia",
        icon: ListTree,
      },
      // {
      //   title: "Short Term Programs",
      //   href: "/admin/programs/short-term-section",
      //   icon: ListTree,
      // },
    ],
  },

  {
    title: "Integrated",
    permission: "integrated",
    icon: FolderKanban,
    children: [
      {
        title: "Curriculum",
        href: "/admin/integrated/curriculums",
        icon: ListTree,
      },
      { title: "Bento", href: "/admin/integrated/bento", icon: ListTree },
      {
        title: "Features",
        href: "/admin/integrated/feature-section",
        icon: ListTree,
      },
    ],
  },
  {
    title: "orbit Content",
    permission: "orbit",
    icon: FolderKanban,
    children: [
      { title: "All orbit Content", href: "/admin/orbit", icon: ListTree },
      {
        title: "Create orbit Content",
        href: "/admin/orbit/create",
        icon: ListTree,
      },
    ],
  },

  {
    title: "Home Page",
    permission: "homepage",
    icon: Home,
    children: [
      {
        title: "Hero Section Content",
        href: "/admin/homepage/hero",
        icon: MonitorSmartphone,
      },
      {
        title: "Comparison Section",
        href: "/admin/homepage/comparisons",
        icon: MonitorSmartphone,
      },
      {
        title: "Careers Section",
        href: "/admin/homepage/careers",
        icon: MonitorSmartphone,
      },

      {
        title: "Features Section",
        href: "/admin/homepage/features",
        icon: MonitorSmartphone,
      },
      {
        title: "Why us",
        href: "/admin/homepage/whyus",
        icon: MonitorSmartphone,
      },
      {
        title: "Infrastructure Section",
        href: "/admin/homepage/home-crousel",
        icon: MonitorSmartphone,
      },
      {
        title: "News Carousel",
        href: "/admin/homepage/news",
        icon: MonitorSmartphone,
      },
    ],
  },
  {
    title: "First Page",
    permission: "firstpage",
    icon: Home,
    children: [
      {
        title: "Hero Section Content",
        href: "/admin/firstPage/homepage-content",
        icon: MonitorSmartphone,
      },

      {
        title: "Video Sections",
        href: "/admin/firstPage/video-sections",
        icon: Video,
      },
      {
        title: "All Course Overviews",
        href: "/admin/firstPage/course-overviews",
        icon: ListTree,
      },
      // { title: "Add Course Overview", href: "/admin/firstPage/course-overviews/create", icon: ListTree },

      {
        title: "Certificates",
        href: "/admin/firstPage/certificates",
        icon: Award,
      },
      {
        title: "Smart Dashboard",
        href: "/admin/firstPage/smartdashboard",
        icon: MonitorSmartphone,
      },
      // {
      //   title: "USP",
      //   href: "/admin/firstPage/usp",
      //   icon: Brain,
      // },
      {
        title: "Alumni",
        href: "/admin/firstPage/alumni",
        icon: UserCircle,
      },
    ],
  },
  {
    title: "Second Page",
    permission: "secondpage",
    icon: Home,
    children: [
      {
        title: "courseover-view",
        href: "/admin/course-over-view/ui",
        icon: Home,
      },
      {
        title: "Connect With Us",
        href: "/admin/secondPage/connect-with-us",
        icon: MonitorSmartphone,
      },
      {
        title: "Project List",
        href: "/admin/secondPage/projects",
        icon: MonitorSmartphone,
      },
      {
        title: "Contact List",
        href: "/admin/secondPage/connect-with-us/contacts",
        icon: MonitorSmartphone,
      },
      {
        title: "Admission Process",
        href: "/admin/secondPage/admissionprocess",
        icon: MonitorSmartphone,
      },
    ],
  },
  {
    title: "Third Page",
    permission: "thirdpage",
    icon: Home,
    children: [
      {
        title: "course Details",
        href: "/admin/course-details/ui",
        icon: Home,
      },
      {
        title: "Benefits",
        href: "/admin/thirdPage/benefits",
        icon: MonitorSmartphone,
      },
      {
        title: "Advantages",
        href: "/admin/thirdPage/advantages",
        icon: MonitorSmartphone,
      },
      {
        title: "AI Programs",
        href: "/admin/thirdPage/aiprograms",
        icon: MonitorSmartphone,
      },
      {
        title: "Course Benefits",
        href: "/admin/thirdPage/coursebenefits",
        icon: MonitorSmartphone,
      },
    ],
  },
  {
    title: "Testimonials",
    permission: "testimonials",
    icon: Quote,
    children: [
      {
        title: "All Testimonials",
        href: "/admin/firstPage/testimonial",
        icon: ListTree,
      },
      {
        title: "Add Testimonial",
        href: "/admin/firstPage/testimonial/create",
        icon: ListTree,
      },
    ],
  },

  {
    title: "Main Sections",
    // permission: "mainsection",
    icon: Quote,
    children: [
      {
        title: "Blogs table",
        permission: "blogs",
        href: "/admin/categories",
        icon: ListTree,
      },
      {
        title: "Newsletter Subscribers",
        permission: "leads",
        href: "/admin/newsletter",
        icon: ListTree,
      },
      {
        title: "Contacts",
        permission: "leads",
        href: "/admin/contact",
        icon: ListTree,
      },
      {
        title: "Recognised",
        permission: "firstpage",
        href: "/admin/firstPage/recognised",
        icon: Video,
      },

      {
        title: "Footer",
        permission: "footer",
        href: "/admin/footer",
        icon: CheckCircle,
      },
      {
        title: "Visit Site",
        href: "/",
        icon: Home,
      },
    ],
  },

  {
    title: "Salary & Hike ",
    permission: "placements",
    icon: Building2,
    children: [
      {
        title: "All Hiring Companies",
        href: "/admin/firstPage/hiring-companies",
        icon: ListTree,
      },
      {
        title: "Create Hiring Company",
        href: "/admin/firstPage/hiring-companies/create",
        icon: ListTree,
      },
    ],
  },
  {
    title: "Benefits",
    icon: Star,
    permission: "firstpage",
    children: [
      {
        title: "All Benefits",
        href: "/admin/firstPage/benefits",
        icon: ListTree,
      },
      {
        title: "Create Benefit",
        href: "/admin/firstPage/benefits/create",
        icon: ListTree,
      },
    ],
  },
  {
    title: "CTA",
    permission: "cta",
    icon: Megaphone,
    children: [
      { title: "All CTAs", href: "/admin/firstPage/cta", icon: ListTree },
      {
        title: "Create CTA",
        href: "/admin/firstPage/cta/create",
        icon: ListTree,
      },
    ],
  },
  {
    title: "Placed Students",
    icon: GraduationCap,
    permission: "placements",
    children: [
      {
        title: "All Placed Students",
        href: "/admin/firstPage/student-details",
        icon: ListTree,
      },
      {
        title: "Add Placed Student",
        href: "/admin/firstPage/student-details/create",
        icon: ListTree,
      },
    ],
  },
  {
    title: "FAQ",
    permission: "faq",
    icon: HelpCircle,
    children: [
      { title: "All FAQ", href: "/admin/firstPage/faqsection", icon: ListTree },
      {
        title: "Add FAQ",
        href: "/admin/firstPage/faqsection/create",
        icon: ListTree,
      },
    ],
  },
  {
    title: "Enquiry Form",
    permission: "leads",
    icon: HelpCircle,
    children: [
      {
        title: "All Enquiries",
        href: "/admin/firstPage/registeration/registrationform",
        icon: ListTree,
      },
    ],
  },
  {
    title: "Asset Uploads",
    permission: "thirdpage",
    icon: HelpCircle,
    children: [
      {
        title: "All Assets",
        href: "/admin/masters/media",
        icon: ListTree,
      },
    ],
  },
];
