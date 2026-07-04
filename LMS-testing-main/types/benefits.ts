// types/benefits.ts
export type BenefitItem = {
  _id: string;
  title: string;
  description: string;
  images: string[];
};

export type BenefitSection = {
  _id: string;
  sectionName: string;
  items: BenefitItem[];
};
