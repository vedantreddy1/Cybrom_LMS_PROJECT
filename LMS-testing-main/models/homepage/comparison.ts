import mongoose from "mongoose";

const ComparisonSchema = new mongoose.Schema({
  cybrom: {
    text: { type: String},
    image: { type: String },
    description: {type: String}
  },
  competitor: {
    text: { type: String },
    image: { type: String },
    description: {type: String}
  },
});

export default mongoose.models.comparisons ||
  mongoose.model("comparisons", ComparisonSchema);
