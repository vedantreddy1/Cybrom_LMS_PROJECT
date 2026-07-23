import mongoose from "mongoose";

const whyusSchema = new mongoose.Schema({
  whyusimg: { type: String },
  cards: [{ logo: { type: String }, description: { type: String } }],
  videourl: {type:String},
  title: {type: String},
  description: {type:String}
});

const features = mongoose.models.whyus || mongoose.model("whyus", whyusSchema);
export default features;
