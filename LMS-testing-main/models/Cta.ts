import mongoose, { Schema, model, models } from "mongoose";

// Subdocument for Button
const ButtonSchema = new Schema({
  text: { type: String, required: true },
  link: { type: String, required: true },
  style: {
    type: String,
    enum: ["primary", "secondary", "outline"],
    default: "primary",
  },
});

// Main CTA Section Schema
const CTASectionSchema = new Schema(
  {
    title: { type: String, required: true }, 
    tagline: { type: String },               
    images: [{ type: String }],          
    button: ButtonSchema,                    
    bgColor: { type: String, default: "#ffffff" }, 
  },
  { timestamps: true } 
);


const CTASection =
  models.CTASection || model("CTASection", CTASectionSchema);

export default CTASection;
