import mongoose from "mongoose";

const { Schema } = mongoose;

const CourseSchema = new Schema(
  {
    // 🎓 Main Title
    bgColor: { type: String, required: false },
    textColor: { type: String, required: false },
    title: { type: String, required: true },
imageURL: { type: String, required: false },
    program: { type: Schema.Types.ObjectId, ref: "Program", required: true },

    typeId: { type: Schema.Types.ObjectId,ref:"Type", required: false, unique: true,sparse: true },
    type: { type: String, required: true, unique: true },

    // ⏳ Duration Section
    duration: {
      course: { type: String, required: true },
      internship: { type: String, required: true },
      total: { type: String, required: true },
    },

    // 📝 Overview Section (title + sections)
    overview: {
      title: { type: String, required: true },
      sections: [
        {
          heading: { type: String, required: true },
          description: { type: String, required: true },
        },
      ],
    },

    // 🛠️ Projects & Case Studies
    // projectsAndCases: {
    //   title: { type: String, required: true },
    //   items: [
    //     {
    //       icon: { type: String, required: true },
    //       label: { type: String, required: true },
    //     },
    //   ],
    // },

    // 🎁 Benefits Section (icon + label)
    benefits: {
      title: { type: String, required: true },
      items: [
        {
          icon: { type: String, required: true },
          label: { type: String, required: true },
        },
      ],
    },

    // 🧰 Tools & Technologies (Image or GIF)
    toolsAndTechnologies: {
      title: { type: String, required: true },
      items: [
        {
          name: { type: String, required: true },
          media: { type: String, required: true },
        },
      ],
    },
  },
  { timestamps: true }
);

export default mongoose.models.CourseOverviewDetails || mongoose.model("CourseOverviewDetails", CourseSchema);
