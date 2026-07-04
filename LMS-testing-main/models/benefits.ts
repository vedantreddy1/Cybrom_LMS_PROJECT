import mongoose, { Schema, model, models } from "mongoose";

// Each item inside a section
const BenefitItemSchema = new Schema({
  title: { type: String }, 
  description: { type: String }, 
  images: [{ type: String }], 
  bgColor: { type: String },

});


const BenefitSectionSchema = new Schema({
  sectionName: { type: String, required: true },
  colorCode: { type: String },
  items: [BenefitItemSchema], 
});


const BenefitSchema = new Schema(
  {

    sections: [BenefitSectionSchema], 
  },
  { timestamps: true }
);


export default models.FirstBenefit || model("FirstBenefit", BenefitSchema);
