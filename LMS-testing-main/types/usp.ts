export interface USPItem {
  cardNumber?: number;  // auto-increment handled in backend
  icon?: string;
  title: string;
  content: string;
  bgColor?: string;
}

export interface USPSection {
  _id?: string;
  name: string;
  heading: string;
  buttonText?: string;
  buttonLink?: string;
  usps: USPItem[];
  
}
