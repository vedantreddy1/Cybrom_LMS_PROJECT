// types.ts
export interface CourseRow {
  _id: string; // MongoDB id
  title: string;
  subHeading?: string;
  itemsCount: number;
  createdAt: string;
}
