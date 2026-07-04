export interface FooterType {
  _id: string;
  companyName: string;
  companyLogo: {
    logo: string;
    url: string;
  };
  companyDescription: string;
  contactInfo?: {
    email?: string;
    phone?: string;
    address?: string;
  };
  quickLinks: { label: string; url: string }[];
  extraLinks: { label: string; url: string }[];
  policies: { label: string; url: string }[];
  socialIcons: {
    icon?: string;
    iconUrl?: string;
    url: string;
  }[];
  copyright: string;
};
