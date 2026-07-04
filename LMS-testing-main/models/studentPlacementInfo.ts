// models/Student.ts
import mongoose from "mongoose";

const StudentSchema= new mongoose.Schema(
  {
    studentname: {
      type: String,
    },
    collegename: {
      type: String,
    },
    passoutyear: {
      type: Number,
    },
    coursefromcollege: {
      type: String,
    },
    coursefromcybrom: {
      type: String,
    },
    reviews: {
      type: String,
    },
    ratings: {
      type: Number,
    },
    placedat: {
      type: String,
    },
    placedyear: {
      type: Number,
    },
    studentimage: {
      type: String,
    },
    designation:{
      type:String,
      require:false,
    },
    companylogo: {
      type: String,
    },
    storage:{
      type:String,
      require:false
    }
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.StudentPlacementRecord || mongoose.model("StudentPlacementRecord", StudentSchema);
