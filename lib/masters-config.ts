import MediaAsset from "@/models/MasterModels/MediaAsset";

export const MASTER_CONFIG = {
  technologies: {
    title: "Technologies",
    endpoint: "/api/masters/technology",
    fields: [
      {
        name: "name",
        label: "Name",
        type: "text",
      },
      {
        name: "slug",
        label: "Slug",
        type: "text",
      },
      // {
      //   name: "icon",
      //   label: "Icon URL",
      //   type: "image",
      // },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: [
          "Frontend",
          "Backend",
          "Database",
          "AI",
          "Data Science",
          "Cyber Security",
          "Digital Marketing",
          "DevOps",
          "Cloud",
          "Programming Language",
          "Framework",
          "Tool",
        ],
      },
      {
        name: "color",
        label: "Color",
        type: "color",
      },
      {
        name: "mediaAssetId",
        label: "Media Asset",
        type: "asset-selector",
      },
    ],
  },
  topics: {
    title: "Topics",
    endpoint: "/api/masters/topics",

    fields: [
      {
        name: "name",
        label: "Topic Name",
        type: "text",
      },

      {
        name: "slug",
        label: "Slug",
        type: "text",
      },

      // {
      //   name: "icon",
      //   label: "Icon",
      //   type: "hidden",
      // },

      {
        name: "mediaAssetId",
        label: "Media Asset",
        type: "asset-selector",
      },

      {
        name: "technologyIds",
        label: "Technologies",
        type: "multi-select-api",

        endpoint: "/api/masters/technology",

        labelKey: "name",
        valueKey: "_id",
      },

      {
        name: "isActive",
        label: "Status",
        type: "checkbox",
      },
    ],
  },

  tools: {
    title: "Tools",
    endpoint: "/api/masters/tool",
    fields: [
      {
        name: "name",
        label: "Name",
        type: "text",
      },
      {
        name: "slug",
        label: "Slug",
        type: "text",
      },
      // {
      //   name: "icon",
      //   label: "Icon URL",
      //   type: "image",
      // },

      {
        name: "category",
        label: "Category",
        type: "select",
        options: [
          "IDE",
          "Version Control",
          "Database",
          "Testing",
          "Deployment",
          "Design",
          "Productivity",
          "Cloud",
          "AI",
        ],
      },
      {
        name: "mediaAssetId",
        label: "Media Asset",
        type: "asset-selector",
      },
    ],
  },

  skills: {
    title: "Skills",
    endpoint: "/api/masters/skill",
    fields: [
      {
        name: "name",
        label: "Skill Name",
        type: "text",
      },
      {
        name: "slug",
        label: "Slug",
        type: "text",
      },
      // {
      //   name: "icon",
      //   label: "Icon",
      //   type: "image",
      // },
      {
        name: "color",
        label: "Color",
        type: "color",
      },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: [
          "Frontend",
          "Backend",
          "Database",
          "Programming",
          "AI",
          "Data Science",
          "Cyber Security",
          "Cloud",
          "DevOps",
          "Soft Skills",
        ],
      },
      {
        name: "mediaAssetId",
        label: "Media Asset",
        type: "asset-selector",
      },
    ],
  },

  careers: {
    title: "Careers",
    endpoint: "/api/masters/career",
    fields: [
      {
        name: "role",
        label: "Role",
        type: "text",
      },
      {
        name: "slug",
        label: "slug",
        type: "text",
      },
      {
        name: "salaryRange",
        label: "Salary Range",
        type: "text",
      },
    ],
  },

  highlights: {
    title: "Highlights",
    endpoint: "/api/masters/highlight",
    fields: [
      {
        name: "title",
        label: "Title",
        type: "text",
      },
      // {
      //   name: "icon",
      //   label: "Icon URL",
      //   type: "image",
      // },
      {
        name: "mediaAssetId",
        label: "Media Asset",
        type: "asset-selector",
      },
    ],
  },

  projects: {
    title: "Projects",
    endpoint: "/api/masters/Projects",
    fields: [
      {
        name: "title",
        label: "Title",
        type: "text",
      },
      {
        name: "slug",
        label: "Slug",
        type: "text",
      },
      // {
      //   name: "image",
      //   label: "Image URL",
      //   type: "image",
      // },
      // {
      //   name: "description",
      //   label: "Description",
      //   type: "textarea",
      // },
      {
        name: "difficulty",
        label: "Difficulty",
        type: "select",
        options: ["Beginner", "Intermediate", "Advanced"],
      },
      {
        name: "mediaAssetId",
        label: "Media Asset",
        type: "asset-selector",
      },
    ],
  },
  media: {
    title: "Media Assets",
    endpoint: "/api/masters/media",
    filters: {
      technology: true,
      status: true,
      search: true,
    },
    fields: [
      {
        name: "name",
        label: "Name",
        type: "text",
      },

      {
        name: "slug",
        label: "Slug",
        type: "text",
      },

      {
        name: "fileUrl",
        label: "Asset",
        type: "image",
      },

      {
        name: "type",
        label: "Type",
        type: "select",
        options: ["icon", "image", "banner", "logo"],
      },

      {
        name: "category",
        label: "Category",
        type: "select",
        options: [
          "frontend",
          "backend",
          "database",
          "cloud",
          "ai",
          "marketing",
          "security",
          "design",
          "general",
        ],
      },

      {
        name: "isActive",
        label: "Status",
        type: "checkbox",
      },
    ],
  },
} as const;
