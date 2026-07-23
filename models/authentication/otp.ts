import mongoose from "mongoose";

const OtpSchema = new mongoose.Schema(
  {
    otp: {type:String,expires: 300},
  },
  { timestamps: true }
);
const OTP = mongoose.models.otp || mongoose.model("otp", OtpSchema);

export default OTP;
