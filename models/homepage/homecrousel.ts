import mongoose from "mongoose";

const crouselSchema = new mongoose.Schema(
  {
    images: [
      {
        url: { type: String },
      },
    ],
  },
  { timestamps: true }
);

const homeCrousel =
  mongoose.models.homecrousel || mongoose.model("homecrousel", crouselSchema);

export default homeCrousel;
