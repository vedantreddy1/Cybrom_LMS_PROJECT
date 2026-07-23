import mongoose, { Schema, Document } from "mongoose";

export interface ICourseItem {
  heading?: string;
  content: string;
 // Array of images per section
}

export interface ICourseOverview extends Document {
  slug?: string;
  title: string;
  subHeading?: string;
  items: ICourseItem[];
  createdAt: Date;
  updatedAt: Date;
   imageUrls: string[]; 
}

const CourseItemSchema = new Schema<ICourseItem>({
  heading: { type: String, trim: true },
  content: { type: String, required: true, trim: true },
   // Store multiple images
});

const CourseOverviewSchema = new Schema<ICourseOverview>(
  {
    slug: { type: String, trim: true },
    title: { type: String, required: true, trim: true },
    subHeading: { type: String, trim: true },
    items: { type: [CourseItemSchema], default: [] },
    imageUrls: { type: [String], default: [] },
  },
  { timestamps: true }
);

export default
  (mongoose.models.CourseOverview as mongoose.Model<ICourseOverview>) ||
  mongoose.model<ICourseOverview>("CourseOverview", CourseOverviewSchema);
