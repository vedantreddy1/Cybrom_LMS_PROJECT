import mongoose from "mongoose";
import slugify from "slugify";

const CarouselItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  image: { type: String, required: true },
  description: { type: String, required: true },
});

const YearSchema = new mongoose.Schema({
  yearNumber: { type: Number, required: true },
  yearName: { type: String, required: true },
  label: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  skills: [{ type: String }],
  technologies: [{ type: String }],
  carousel: [CarouselItemSchema],
});

const CurriculumSchema = new mongoose.Schema(
  {
    curriculumName: { type: String, required: true },
    curriculumCode: { type: String, unique: true },
    slug: { type: String, unique: true, index: true },
    bgColor: { type: String },
    durations: [YearSchema],
  },
  { timestamps: true }
);

// Auto-generate slug
CurriculumSchema.pre("save", function (next) {
  if (this.isModified("curriculumName")) {
    this.slug = slugify(this.curriculumName, { lower: true, strict: true });
  }
  next();
});

export default mongoose.models.Curriculum ||
  mongoose.model("Curriculum", CurriculumSchema);
