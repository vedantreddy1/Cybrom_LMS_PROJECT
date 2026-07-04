import mongoose from "mongoose";

const AdmissionProcessSchema = new mongoose.Schema({
  companylogo: [String],
  heading: { type: String },
  alumni: [
    {
      logo: { type: String },
      title: { type: String },
      description: { type: String },
    },
  ],
  title: { type: String },
  buttontext: { type: String },
  buttonlink: { type: String },
  bgimage: { type: String },
  //cards
  cards: [
    {
      bgcolor: { type: String },
      title: { type: String },
      description: { type: String },
    },
  ],
});

export default mongoose.models.admissionprocesss || mongoose.model("admissionprocesss", AdmissionProcessSchema);
