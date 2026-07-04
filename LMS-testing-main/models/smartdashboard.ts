import mongoose from "mongoose";

const smartDashboardSchema = new mongoose.Schema({
  slug: {type: String},
  title: { type: String, required: true },
  description: { type: String, required: true },
  contents: [
    {
        title: {type:String},
        description: {type:String},
        image: {type:String}
    }
  ],
},
{timestamps:true});

const SmartDashboard = mongoose.models.SmartDashboard || mongoose.model("SmartDashboard", smartDashboardSchema);

export default SmartDashboard;
