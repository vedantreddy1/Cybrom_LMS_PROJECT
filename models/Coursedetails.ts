// // // import mongoose, { Schema, model, models } from "mongoose";

// // // const courseDetailsSchema = new Schema(
// // //   {
// // //     // 🔹 Type outside
// // //     type: { type: String, required: true },

// // //     subprograms: { type: String, required: true, trim: true },

// // //     // 🔹 Optional typeId
// // //     typeId: { type: Schema.Types.ObjectId, sparse: true },
// // //     imageBanner: { type: String }, // hero/banner image

// // //     // subprogramId: {
// // //     //   type: Schema.Types.ObjectId,
// // //     //   required: false,
// // //     //   index: true,
// // //     // },

// // //     // typeId: {
// // //     //   type: Schema.Types.ObjectId,
// // //     //   required: false,
// // //     //   index: true,
// // //     // },

// // //     // 🔹 Program outside
// // //     program: { type: Schema.Types.ObjectId, ref: "Program", required: true },

// // //     // 🔥 Course array
// // //     courses: [
// // //       {
// // //         imageURL: { type: String },
// // //         colorCode: { type: String },

// // //         mainHeading: { type: String },
// // //         shortDescription: {
// // //           type: String,
// // //           default: "",
// // //         },

// // //         // 🎓 Title of course
// // //         title: { type: String, required: true },

// // //         // 📝 Overview
// // //         // overview: {
// // //         //   sections: [
// // //         //     {
// // //         //       description: { type: String, required: true },
// // //         //     },
// // //         //   ],
// // //         // },
// // //         overview: {
// // //           title: {
// // //             type: String,
// // //             default: "What You'll Learn",
// // //           },

// // //           sections: [
// // //             {
// // //               description: {
// // //                 type: String,
// // //                 required: false,
// // //                 default: "",
// // //                 trim: true,
// // //               },
// // //             },
// // //           ],
// // //         },

// // //         duration: {
// // //           value: Number,
// // //           unit: {
// // //             type: String,
// // //             enum: ["Weeks", "Months"],
// // //           },
// // //         },
// // //         technologies: [
// // //           {
// // //             type: Schema.Types.ObjectId,
// // //             ref: "Technology",
// // //           },
// // //         ],
// // //         topics: [
// // //           {
// // //             type: Schema.Types.ObjectId,
// // //             ref: "Topic",
// // //           },
// // //         ],
// // //         tools: [
// // //           {
// // //             type: Schema.Types.ObjectId,
// // //             ref: "Tool",
// // //           },
// // //         ],
// // //         careerOutcomes: [
// // //           {
// // //             type: Schema.Types.ObjectId,
// // //             ref: "Career",
// // //           },
// // //         ],

// // //         // 🛠️ Projects & Case Studies
// // //         // projectsAndCases: {
// // //         //   title: { type: String, required: true },
// // //         //   items: [
// // //         //     {
// // //         //       icon: { type: String, required: true },
// // //         //       label: { type: String, required: true },
// // //         //     },
// // //         //   ],
// // //         // },
// // //         highlights: [
// // //           {
// // //             type: Schema.Types.ObjectId,
// // //             ref: "Highlight",
// // //           },
// // //         ],
// // //         skills: [
// // //           {
// // //             type: Schema.Types.ObjectId,
// // //             ref: "Skill",
// // //           },
// // //         ],

// // //         moduleOrder: {
// // //           type: Number,
// // //         },

// // //         projects: [
// // //           {
// // //             type: Schema.Types.ObjectId,
// // //             ref: "ProjectCourse",
// // //           },
// // //         ],
// // //       },
// // //     ],
// // //   },
// // //   { timestamps: true },
// // // );
// // // // courseDetailsSchema.index({
// // // //   program: 1,
// // // //   subprograms: 1,
// // // //   type: 1,
// // // // });

// // // courseDetailsSchema.index(
// // //   {
// // //     program: 1,
// // //     subprograms: 1,
// // //     type: 1,
// // //   },
// // //   {
// // //     unique: true,
// // //   },
// // // );
// // // const CourseDetailsModel =
// // //   models.Coursedetails || model("Coursedetails", courseDetailsSchema);

// // // export default CourseDetailsModel;


// // import mongoose, { Schema, model, models } from "mongoose";

// // const courseDetailsSchema = new Schema(
// //   {
// //     // ============================================
// //     // TYPE
// //     // ============================================
// //     // Used for normal Type pages.
// //     // Example: full-stack-python-course
// //     type: {
// //       type: String,
// //       required: false,
// //       default: "",
// //       trim: true,
// //     },

// //     // ============================================
// //     // SHORT-TERM PROGRAM
// //     // ============================================
// //     // Used for Short-Term Program pages.
// //     // Example: python-for-data-science
// //     shorttermSlug: {
// //       type: String,
// //       required: false,
// //       trim: true,
// //     },

// //     // ============================================
// //     // SUBPROGRAM
// //     // ============================================
// //     subprograms: {
// //       type: String,
// //       required: true,
// //       trim: true,
// //     },

// //     // ============================================
// //     // OPTIONAL TYPE ID
// //     // ============================================
// //     typeId: {
// //       type: Schema.Types.ObjectId,
// //       sparse: true,
// //     },

// //     // ============================================
// //     // HERO / BANNER
// //     // ============================================
// //     imageBanner: {
// //       type: String,
// //     },

// //     // ============================================
// //     // PROGRAM
// //     // ============================================
// //     program: {
// //       type: Schema.Types.ObjectId,
// //       ref: "Program",
// //       required: true,
// //     },

// //     // ============================================
// //     // COURSES / MODULES
// //     // ============================================
// //     courses: [
// //       {
// //         imageURL: {
// //           type: String,
// //         },

// //         colorCode: {
// //           type: String,
// //         },

// //         mainHeading: {
// //           type: String,
// //         },

// //         shortDescription: {
// //           type: String,
// //           default: "",
// //         },

// //         // Course / Module title
// //         title: {
// //           type: String,
// //           required: true,
// //         },

// //         // ========================================
// //         // OVERVIEW
// //         // ========================================
// //         overview: {
// //           title: {
// //             type: String,
// //             default: "What You'll Learn",
// //           },

// //           sections: [
// //             {
// //               description: {
// //                 type: String,
// //                 required: false,
// //                 default: "",
// //                 trim: true,
// //               },
// //             },
// //           ],
// //         },

// //         // ========================================
// //         // DURATION
// //         // ========================================
// //         duration: {
// //           value: Number,

// //           unit: {
// //             type: String,
// //             enum: ["Weeks", "Months"],
// //           },
// //         },

// //         // ========================================
// //         // TECHNOLOGIES
// //         // ========================================
// //         technologies: [
// //           {
// //             type: Schema.Types.ObjectId,
// //             ref: "Technology",
// //           },
// //         ],

// //         // ========================================
// //         // TOPICS
// //         // ========================================
// //         topics: [
// //           {
// //             type: Schema.Types.ObjectId,
// //             ref: "Topic",
// //           },
// //         ],

// //         // ========================================
// //         // TOOLS
// //         // ========================================
// //         tools: [
// //           {
// //             type: Schema.Types.ObjectId,
// //             ref: "Tool",
// //           },
// //         ],

// //         // ========================================
// //         // CAREER OUTCOMES
// //         // ========================================
// //         careerOutcomes: [
// //           {
// //             type: Schema.Types.ObjectId,
// //             ref: "Career",
// //           },
// //         ],

// //         // ========================================
// //         // HIGHLIGHTS
// //         // ========================================
// //         highlights: [
// //           {
// //             type: Schema.Types.ObjectId,
// //             ref: "Highlight",
// //           },
// //         ],

// //         // ========================================
// //         // SKILLS
// //         // ========================================
// //         skills: [
// //           {
// //             type: Schema.Types.ObjectId,
// //             ref: "Skill",
// //           },
// //         ],

// //         // ========================================
// //         // MODULE ORDER
// //         // ========================================
// //         moduleOrder: {
// //           type: Number,
// //         },

// //         // ========================================
// //         // PROJECTS
// //         // ========================================
// //         projects: [
// //           {
// //             type: Schema.Types.ObjectId,
// //             ref: "ProjectCourse",
// //           },
// //         ],
// //       },
// //     ],
// //   },
// //   {
// //     timestamps: true,
// //   },
// // );

// // // ======================================================
// // // TYPE PAGE UNIQUE INDEX
// // // ======================================================
// // //
// // // A Type CourseDetails document is uniquely identified by:
// // //
// // // program + subprogram + type
// // //
// // // Only applies when `type` exists.
// // //
// // courseDetailsSchema.index(
// //   {
// //     program: 1,
// //     subprograms: 1,
// //     type: 1,
// //   },
// //   {
// //     unique: true,
// //     partialFilterExpression: {
// //       type: {
// //         $exists: true,
// //         $type: "string",
// //       },
// //     },
// //   },
// // );

// // // ======================================================
// // // SHORT-TERM PAGE UNIQUE INDEX
// // // ======================================================
// // //
// // // A Short-Term CourseDetails document is uniquely identified by:
// // //
// // // program + subprogram + shorttermSlug
// // //
// // // Only applies when `shorttermSlug` exists.
// // //
// // courseDetailsSchema.index(
// //   {
// //     program: 1,
// //     subprograms: 1,
// //     shorttermSlug: 1,
// //   },
// //   {
// //     unique: true,
// //     partialFilterExpression: {
// //       shorttermSlug: {
// //         $exists: true,
// //         $type: "string",
// //       },
// //     },
// //   },
// // );

// // const CourseDetailsModel =
// //   models.Coursedetails ||
// //   model("Coursedetails", courseDetailsSchema);

// // export default CourseDetailsModel;

// import mongoose, { Schema, model, models } from "mongoose";

// const courseDetailsSchema = new Schema(
//   {
//     // ============================================
//     // TYPE
//     // ============================================
//     // Used for normal Type pages.
//     // Example: full-stack-python-course
//     type: {
//       type: String,
//       required: false,
//       default: "",
//       trim: true,
//     },

//     // ============================================
//     // SHORT-TERM PROGRAM
//     // ============================================
//     // Used for Short-Term Program pages.
//     // Example: python-for-data-science
//     shorttermSlug: {
//       type: String,
//       required: false,
//       default: "",
//       trim: true,
//     },

//     // ============================================
//     // SUBPROGRAM
//     // ============================================
//     subprograms: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     // ============================================
//     // OPTIONAL TYPE ID
//     // ============================================
//     typeId: {
//       type: Schema.Types.ObjectId,
//       sparse: true,
//     },

//     // ============================================
//     // HERO / BANNER
//     // ============================================
//     imageBanner: {
//       type: String,
//       default: "",
//     },

//     // ============================================
//     // PROGRAM
//     // ============================================
//     program: {
//       type: Schema.Types.ObjectId,
//       ref: "Program",
//       required: true,
//     },

//     // ============================================
//     // COURSES / MODULES
//     // ============================================
//     courses: [
//       {
//         imageURL: {
//           type: String,
//         },

//         colorCode: {
//           type: String,
//         },

//         mainHeading: {
//           type: String,
//         },

//         shortDescription: {
//           type: String,
//           default: "",
//         },

//         // Course / Module title
//         title: {
//           type: String,
//           required: true,
//         },

//         // ========================================
//         // OVERVIEW
//         // ========================================
//         overview: {
//           title: {
//             type: String,
//             default: "What You'll Learn",
//           },

//           sections: [
//             {
//               description: {
//                 type: String,
//                 required: false,
//                 default: "",
//                 trim: true,
//               },
//             },
//           ],
//         },

//         // ========================================
//         // DURATION
//         // ========================================
//         duration: {
//           value: Number,

//           unit: {
//             type: String,
//             enum: ["Weeks", "Months"],
//           },
//         },

//         // ========================================
//         // TECHNOLOGIES
//         // ========================================
//         technologies: [
//           {
//             type: Schema.Types.ObjectId,
//             ref: "Technology",
//           },
//         ],

//         // ========================================
//         // TOPICS
//         // ========================================
//         topics: [
//           {
//             type: Schema.Types.ObjectId,
//             ref: "Topic",
//           },
//         ],

//         // ========================================
//         // TOOLS
//         // ========================================
//         tools: [
//           {
//             type: Schema.Types.ObjectId,
//             ref: "Tool",
//           },
//         ],

//         // ========================================
//         // CAREER OUTCOMES
//         // ========================================
//         careerOutcomes: [
//           {
//             type: Schema.Types.ObjectId,
//             ref: "Career",
//           },
//         ],

//         // ========================================
//         // HIGHLIGHTS
//         // ========================================
//         highlights: [
//           {
//             type: Schema.Types.ObjectId,
//             ref: "Highlight",
//           },
//         ],

//         // ========================================
//         // SKILLS
//         // ========================================
//         skills: [
//           {
//             type: Schema.Types.ObjectId,
//             ref: "Skill",
//           },
//         ],

//         // ========================================
//         // MODULE ORDER
//         // ========================================
//         moduleOrder: {
//           type: Number,
//         },

//         // ========================================
//         // PROJECTS
//         // ========================================
//         projects: [
//           {
//             type: Schema.Types.ObjectId,
//             ref: "ProjectCourse",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     timestamps: true,
//   }
// );

// // ======================================================
// // TYPE PAGE UNIQUE INDEX
// // ======================================================
// //
// // Unique:
// // program + subprogram + type
// //
// // IMPORTANT:
// // Empty type "" is ignored.
// //

// courseDetailsSchema.index(
//   {
//     program: 1,
//     subprograms: 1,
//     type: 1,
//   },
//   {
//     unique: true,

//     partialFilterExpression: {
//       type: {
//         $type: "string",
//         $ne: "",
//       },
//     },
//   }
// );

// // ======================================================
// // SHORT-TERM PAGE UNIQUE INDEX
// // ======================================================
// //
// // Unique:
// // program + subprogram + shorttermSlug
// //
// // IMPORTANT:
// // Empty shorttermSlug "" is ignored.
// //

// courseDetailsSchema.index(
//   {
//     program: 1,
//     subprograms: 1,
//     shorttermSlug: 1,
//   },
//   {
//     unique: true,

//     partialFilterExpression: {
//       shorttermSlug: {
//         $type: "string",
//         $ne: "",
//       },
//     },
//   }
// );

// // ======================================================
// // MODEL
// // ======================================================

// const CourseDetailsModel =
//   models.Coursedetails ||
//   model("Coursedetails", courseDetailsSchema);

// export default CourseDetailsModel;


import mongoose, { Schema, model, models } from "mongoose";

const courseDetailsSchema = new Schema(
  {
    type: {
      type: String,
      required: false,
      default: "",
      trim: true,
    },

    shorttermSlug: {
      type: String,
      required: false,
      default: "",
      trim: true,
    },

    subprograms: {
      type: String,
      required: true,
      trim: true,
    },

    typeId: {
      type: Schema.Types.ObjectId,
      sparse: true,
    },

    imageBanner: {
      type: String,
      default: "",
    },

    program: {
      type: Schema.Types.ObjectId,
      ref: "Program",
      required: true,
    },

    courses: [
      {
        imageURL: String,

        colorCode: String,

        mainHeading: String,

        shortDescription: {
          type: String,
          default: "",
        },

        title: {
          type: String,
          required: true,
        },

        overview: {
          title: {
            type: String,
            default: "What You'll Learn",
          },

          sections: [
            {
              description: {
                type: String,
                default: "",
                trim: true,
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

        moduleOrder: Number,

        projects: [
          {
            type: Schema.Types.ObjectId,
            ref: "ProjectCourse",
          },
        ],
      },
    ],
  },
  {
    timestamps: true,
  }
);

// ============================================
// TYPE UNIQUE
// ============================================

courseDetailsSchema.index(
  {
    program: 1,
    subprograms: 1,
    type: 1,
  },
  {
    unique: true,
    partialFilterExpression: {
      type: {
        $type: "string",
        $ne: "",
      },
    },
  }
);

// ============================================
// SHORT TERM UNIQUE
// ============================================

courseDetailsSchema.index(
  {
    program: 1,
    subprograms: 1,
    shorttermSlug: 1,
  },
  {
    unique: true,
    partialFilterExpression: {
      shorttermSlug: {
        $type: "string",
        $ne: "",
      },
    },
  }
);

// ============================================
// MODEL
// ============================================

const CourseDetailsModel =
  models.Coursedetails || model("Coursedetails", courseDetailsSchema);

export default CourseDetailsModel;
