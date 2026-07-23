import mongoose from "mongoose";

const InDemandRoleSchema = new mongoose.Schema({
  logo: {type: String},
  bgcolor: {type: String},
  progressTitle: {type: String},
  progress: { type: Number}
});

const PlacementPartnerSchema = new mongoose.Schema({
  name: { type: String },
  logo: { type: String },
});

const SalaryInfoSchema = new mongoose.Schema({
  averageLPA: {type: String}, 
  logo: {type: String},
  description: {type: String},
  bgcolor: {type: String}
});

const HiringCompanies = new mongoose.Schema({
  slug : { type: String },
  highlightWord:{ type: String },
  title1: { type: String },
  title2: { type: String },
  title: { type: String },
  description: { type: String },
  placementpartnertitle: {type: String},
  annualSalaries: [SalaryInfoSchema],
  inDemandRoles: [InDemandRoleSchema],
  placementPartners: [PlacementPartnerSchema]
}, { timestamps: true });

export default mongoose.models.HiringCompanies || mongoose.model("HiringCompanies", HiringCompanies);
