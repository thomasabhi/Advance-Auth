import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
  name: string,
  email: string;
  password: string;

  resetOtp?: string;
  resetOtpExpiry?: Date;
  resetToken?: string;

  otpAttempts: number;
  otpLastSent?: Date;

  isLocked: boolean;
  lockUntil?: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true
    },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },

    resetOtp: String,
    resetOtpExpiry: Date,
    resetToken: String,

    otpAttempts: { type: Number, default: 0 },
    otpLastSent: Date,

    isLocked: { type: Boolean, default: false },
    lockUntil: Date,
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>("User", userSchema);
