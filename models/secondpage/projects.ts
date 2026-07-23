import mongoose from "mongoose";

const projectInnerSchema = new mongoose.Schema(
  {
    tabtitle: { type: String, required: true },
    types: [{ type: String }],
    tabs: [
      {
        tabHeading: { type: String, required: true },
        tabSubheading: { type: String },
        contents: [
          {
            title: { type: String },
            description: { type: String },
          },
        ],
        images: [
          {
            url: { type: String },
          },
        ],
      },
    ],
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    program: { type: String, required: true },
    subprogram: { type: String },
    projects: [projectInnerSchema],
  },
  { timestamps: true }
);

const Projects =
  mongoose.models.projects || mongoose.model("projects", projectSchema);

export default Projects;
