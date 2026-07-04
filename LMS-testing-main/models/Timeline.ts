// models/Timeline.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface ITimeline extends Document {
  title: string;
  uniqKey: string;
  descriptions: string[];
  images: string[];
}

const TimelineSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    uniqKey: { type: String, required: true, unique: true },
    descriptions: [{ type: String }],
    images: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.models.Timeline ||
  mongoose.model<ITimeline>('Timeline', TimelineSchema);
