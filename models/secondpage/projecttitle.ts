import mongoose from "mongoose";
const projectTitleSchema = new mongoose.Schema(
  {
    Heading: { type: String },
    Subheading: { type: String },
    tabs: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'projects'
        }
    ]
  },
  { timestamps: true }
);

const ProjectsTitle =
  mongoose.models.projectsTitle || mongoose.model("projectsTitle", projectTitleSchema);
export default ProjectsTitle;
