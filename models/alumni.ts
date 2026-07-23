import mongoose from "mongoose";

const AlumniSchema = new mongoose.Schema({
  companylogo: [String],
  heading: { type: String },
  alumni: [
    {
      logo: { type: String },
      title: { type: String },
      description: { type: String },
    },
  ],
  buttontext: { type: String },
  buttonlink: { type: String },
  image: { type: String },
  bgimage: { type: String },
});

export default mongoose.models.alumni || mongoose.model("alumni", AlumniSchema);
