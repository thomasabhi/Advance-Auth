import { type Request, type Response } from "express";
import { IUser, User } from "../models/auth.model";
import bcrypt from "bcryptjs";

import type { JwtPayload } from "jsonwebtoken";
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/nodeMailer";
import { generateOtp } from "../utils/otpGenerate";
import { generateTokens } from "../utils/generateToken";
import { otpEmailTemplate } from "../utils/otpTempelete";

class AuthController {
  public registerUser = async (req: Request<{},{},IUser>, res: Response) => {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
        return res.status(400).json({
          message: "All fields are required",
          success: false,
        });
      }
      const exisitingUser = await User.findOne({ email });
      if (exisitingUser) {
        return res.status(400).json({
          message: "User already exists",
          success: false,
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = new User({
        name,
        email,
        password: hashedPassword,
      });
      await user.save()

return res.status(201).json({
  message: "user creaeted successfully",
  success: true,
  user
})

    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: `Internal server error ${error}`,
      });
    }
  };

  public loginUser = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email });
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      if (user.isLocked && user.lockUntil && user.lockUntil > new Date()) {
        return res.status(403).json({
          message: "Account locked. Try again later",
        });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      
      const { accessToken, refreshToken } = generateTokens({
        _id: user._id.toString(),
      });

      res.json({
        accessToken,
        refreshToken,
        user
      })


    
    } catch (err) {
      console.error("Login Error:", err);
      return res.status(500).json({ message: "Login failed" });
    }
  };

  

  public logoutUser = async (req: Request, res: Response) => {
    try {
      const { refreshToken } = req.body;

      const user = await User.findOne({ resetToken: refreshToken });
      if (user) {
        user.resetToken = undefined;
        await user.save();
      }

      res
        .status(200)
        .json({ message: "Logged out successfully", success: true });
    } catch (error) {
      return res.status(500).json({
        message: "Logout failed",
        error,
        success: false,
      });
    }
  };

  public forgotPassword = async (req: Request, res: Response) => {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    //  Account lock
    if (user.isLocked && user.lockUntil && user.lockUntil > new Date()) {
      return res.status(403).json({ message: "Account locked" });
    }

    //  Cooldown 60s
    if (
      user.otpLastSent &&
      Date.now() - user.otpLastSent.getTime() < 60 * 1000
    ) {
      return res
        .status(429)
        .json({ message: "Please wait before requesting OTP" });
    }

    const otp = generateOtp();
    user.resetOtp = await bcrypt.hash(otp, 10);
    user.resetOtpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    user.otpLastSent = new Date();
    user.otpAttempts = 0;

    await user.save();

         await sendEmail(email, "Your OTP Code", otpEmailTemplate(otp, email));


    res.status(200).json({ message: "OTP sent to email" });
  };

  public resetPassword = async (req: Request, res: Response) => {
    const { email, otp, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !user.resetOtp || !user.resetOtpExpiry)
      return res.status(400).json({ message: "Invalid request" });

    //  OTP expired
    if (user.resetOtpExpiry < new Date()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    const isValidOtp = await bcrypt.compare(otp, user.resetOtp);

    if (!isValidOtp) {
      user.otpAttempts += 1;

      if (user.otpAttempts >= 5) {
        user.isLocked = true;
        user.lockUntil = new Date(Date.now() + 15 * 60 * 1000);
      }

      await user.save();

      return res.status(400).json({
        message: "Invalid OTP",
        attemptsLeft: Math.max(0, 5 - user.otpAttempts),
      });
    }

    // Success
    user.password = await bcrypt.hash(password, 10);
    user.resetOtp = undefined;
    user.resetOtpExpiry = undefined;
    user.otpAttempts = 0;
    user.isLocked = false;
    user.lockUntil = undefined;

    await user.save();

    res.json({ message: "Password reset successful" });
  };
}

export const authController = new AuthController();
