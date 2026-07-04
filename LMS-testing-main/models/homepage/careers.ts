import mongoose from "mongoose";

const CareerSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  imageTop: { type: String },     
  imageBottom: { type: String }, 
}, { timestamps: true });          

export default mongoose.models.careers || mongoose.model("careers", CareerSchema);
