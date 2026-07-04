import mongoose from "mongoose";

const connectwithusSchema = new mongoose.Schema({
  maintitle: {type: String},
  logo: { type: String },
  title: { type: String },
  description: { type: String },
  formdata: [
    {
      name: { type: String },
      email: { type: String },
      contact: { type: String },
      course: { type: String },
    }
  ],
  bgimage: {type: String},
  checkbox: {
    check: { type: Boolean },
    title: { type: String },
    link: { type: String },
  },
  button: {type: String},
  contactwith: [
    {
      logo: { type: String },
      title: { type: String },
      subtitle: {type: String}
    },
  ],
  mapurl: {type: String}
});

const ConnectWithUs = mongoose.models.ConnectWithUs || mongoose.model("ConnectWithUs", connectwithusSchema);

export default ConnectWithUs;
