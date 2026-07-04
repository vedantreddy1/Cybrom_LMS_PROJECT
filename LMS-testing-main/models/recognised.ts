import mongoose from "mongoose";

const RecognizeSchema = new mongoose.Schema(
  {
    highlightWord: {
      type: String,
    },
    maintitle: {
      type: String,
    },
    subtitle: {
      type: String,
    },
    logo: [{ logo: String }],
    title: {
      type: String,
    },
    description: {
      type: String,
    },
    button: {
      type: String,
    },
    buttonlink: {
      type: String,
    },
    certificate: {
      type: String,
    },
    // seal: {
    //   type: String,
    // },
    bgimage: {
      type: String,
    },
    cards: [
      {
        icon: { type: String },
        title: { type: String },
        description: { type: String },
        bgcolor: { type: String }
      },
    ],
    otherrecognizetitle: { type: String },
    companylogos: [{ logo: String }],
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

// Export the model
export default mongoose.models.Recognize ||
  mongoose.model("Recognize", RecognizeSchema);
