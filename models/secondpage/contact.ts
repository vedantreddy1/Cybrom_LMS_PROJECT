
import mongoose from "mongoose";

const ContactForm = new mongoose.Schema(
    {
      name: { type: String },
      email: { type: String },
      contact: { type: Number },
      course: { type: String },
    },
    {timestamps:true}
)
const Contact = mongoose.models.Contact || mongoose.model("Contact", ContactForm);

export default Contact;
