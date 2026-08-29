// // import mongoose from "mongoose";

import mongoose from "mongoose";

// // const CareerSchema = new mongoose.Schema({
// //   title: { type: String, required: true },
// //   description: { type: String },
// //   imageTop: { type: String },     
// //   imageBottom: { type: String }, 
// // }, { timestamps: true });          

// // export default mongoose.models.careers || mongoose.model("careers", CareerSchema);


// import mongoose from "mongoose";

// const CareerSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     description: {
//       type: String,
//       default: "",
//     },

//     imageTop: {
//       type: String,
//       default: "",
//     },

//     imageBottom: {
//       type: String,
//       default: "",
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// export default mongoose.models.Career ||
//   mongoose.model("Career", CareerSchema);


const CareerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    role: {
      type: String,
      default: "",
      trim: true,
    },

    slug: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    imageTop: {
      type: String,
      default: "",
    },

    imageBottom: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Career =
  mongoose.models.careers ||
  mongoose.model("careers", CareerSchema);

export default Career;