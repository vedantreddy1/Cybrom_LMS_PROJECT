import mongoose, { Schema, model, models } from "mongoose";

const courseDetailsSchema = new Schema(
  {
    // 🔹 Type outside
    type: { type: String, required: true },

    subprograms: { type: String, required: true, trim: true },

    // 🔹 Optional typeId
    typeId: { type: Schema.Types.ObjectId, sparse: true },
    imageBanner: { type: String }, // hero/banner image

    // subprogramId: {
    //   type: Schema.Types.ObjectId,
    //   required: false,
    //   index: true,
    // },

    // typeId: {
    //   type: Schema.Types.ObjectId,
    //   required: false,
    //   index: true,
    // },

    // 🔹 Program outside
    program: { type: Schema.Types.ObjectId, ref: "Program", required: true },

    // 🔥 Course array
    courses: [
      {
        imageURL: { type: String },
        colorCode: { type: String },

        mainHeading: { type: String },
        shortDescription: {
          type: String,
          default: "",
        },

        // 🎓 Title of course
        title: { type: String, required: true },

        // 📝 Overview
        // overview: {
        //   sections: [
        //     {
        //       description: { type: String, required: true },
        //     },
        //   ],
        // },
        overview: {
          title: {
            type: String,
            default: "What You'll Learn",
          },

          sections: [
            {
              description: {
                type: String,
                required: true,
              },
            },
          ],
        },

        duration: {
          value: Number,
          unit: {
            type: String,
            enum: ["Weeks", "Months"],
          },
        },
        technologies: [
          {
            type: Schema.Types.ObjectId,
            ref: "Technology",
          },
        ],
        topics: [
          {
            type: Schema.Types.ObjectId,
            ref: "Topic",
          },
        ],
        tools: [
          {
            type: Schema.Types.ObjectId,
            ref: "Tool",
          },
        ],
        careerOutcomes: [
          {
            type: Schema.Types.ObjectId,
            ref: "Career",
          },
        ],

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
        highlights: [
          {
            type: Schema.Types.ObjectId,
            ref: "Highlight",
          },
        ],
        skills: [
          {
            type: Schema.Types.ObjectId,
            ref: "Skill",
          },
        ],

        moduleOrder: {
          type: Number,
        },

        projects: [
          {
            type: Schema.Types.ObjectId,
            ref: "ProjectCourse",
          },
        ],
      },
    ],
  },
  { timestamps: true },
);
// courseDetailsSchema.index({
//   program: 1,
//   subprograms: 1,
//   type: 1,
// });

courseDetailsSchema.index(
  {
    program: 1,
    subprograms: 1,
    type: 1,
  },
  {
    unique: true,
  },
);
const CourseDetailsModel =
  models.Coursedetails || model("Coursedetails", courseDetailsSchema);

export default CourseDetailsModel;
