import mongoose, { Schema, Document } from "mongoose";

interface CompanyLogo {
  logo: string;
  url: string;
}

interface Link {
  label: string;
  url: string;
}

interface SocialIcon {
  icon?: string;      
  iconUrl?: string;    
  url: string;        
}

interface ContactInfo {
  email?: string;
  phone?: string;
  address?: string;
}

export interface IFooter extends Document {
  companyName: string;
  companyLogo: CompanyLogo;
  companyDescription: string;
  contactInfo?: ContactInfo; // Added
  quickLinks: Link[];
  extraLinks: Link[];
  policies: Link[];
  socialIcons: SocialIcon[];
  copyright: string;
}

const FooterSchema = new Schema<IFooter>(
  {
    companyName: { type: String, required: true },

    companyLogo: {
      logo: { type: String, required: true },
      url: { type: String, required: true },
    },

    companyDescription: { type: String, required: true },

    contactInfo: {
      email: { type: String },
      phone: { type: String },
      address: { type: String },
    },

    quickLinks: [
      {
        label: { type: String, required: true },
        url: { type: String, required: true },
      },
    ],

    extraLinks: [
      {
        label: { type: String, required: true },
        url: { type: String, required: true },
      },
    ],

    policies: [
      {
        label: { type: String, required: true },
        url: { type: String, required: true },
      },
    ],

    socialIcons: [
      {
        icon: { type: String, required: true },
        url: { type: String, required: true },
        iconUrl: { type: String, required: false },
      },
    ],

    copyright: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Footer ||
  mongoose.model<IFooter>("Footer", FooterSchema);
