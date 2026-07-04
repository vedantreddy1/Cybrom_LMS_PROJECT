export interface AdvantageItem {
  icon: string; // can store URL or class
  content: string;
}

export interface Advantage {
  _id?: string;
  heading: string;
  subHeading?: string;
  imageUrl?: string; // main image
  backgroundImageUrl?: string; // optional background
  advantages: AdvantageItem[]; // the items
  onDelete?: (id: string) => void;
} 
