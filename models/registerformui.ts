import mongoose from "mongoose";
const FormUISchema = new mongoose.Schema(
  {
    title: { type: String },
    buttontext: { type: String},
    description: { type: String}
  },
  { timestamps: true }
);
const RegisterFormUI =
  mongoose.models.registerui || mongoose.model("registerui", FormUISchema);

export default RegisterFormUI;
