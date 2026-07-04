import mongoose from "mongoose";

const certificate = new mongoose.Schema(
  {
    tabtitle: { type: String },
    logo: { type: String },
    subtitle: { type: String },
    title: { type: String },
    description: { type: String },
    certificate: { type: String },
  },
  { timestamps: true }
);

const Certificate =
  mongoose.models.Certificate || mongoose.model("Certificate", certificate);

export default Certificate;
