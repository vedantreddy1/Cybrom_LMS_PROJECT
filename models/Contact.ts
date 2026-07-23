import mongoose, { Schema, model, models } from "mongoose";

export interface IContact {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message?: string;
  createdAt?: Date;
}

const contactSchema = new Schema<IContact>({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  message: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const Contact = models.Contact || model<IContact>("Contact", contactSchema);

export default Contact;
