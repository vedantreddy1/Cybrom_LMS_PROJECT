import mongoose from "mongoose";

const RegistrationFormSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    contact: { type: Number, required: true },
    branch: { type: String, required: true },
    courseInterest: { type: String},
     message: { type: String },
  },
  { timestamps: true }
);

const RegistrationForm =
  mongoose.models.RegistrationForm ||
  mongoose.model("RegistrationForm", RegistrationFormSchema);

export default RegistrationForm;
