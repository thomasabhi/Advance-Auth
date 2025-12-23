import jwt, { SignOptions } from "jsonwebtoken";
import dotenv from "dotenv"
import type ms from "ms";

dotenv.config()

const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET!;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET!;

if (!JWT_ACCESS_SECRET || !JWT_REFRESH_SECRET) {
  console.error("JWT_ACCESS_SECRET:", JWT_ACCESS_SECRET);
  console.error("JWT_REFRESH_SECRET:", JWT_REFRESH_SECRET);
  throw new Error("JWT secrets are not defined");
}

interface UserPayload {
  _id: string;
}

const accessTokenOptions: SignOptions = {
  expiresIn: (process.env.ACCESS_TOKEN_EXPIRE || "15m") as ms.StringValue,
};

const refreshTokenOptions: SignOptions = {
  expiresIn: (process.env.REFRESH_TOKEN_EXPIRE || "7d") as ms.StringValue,
};

export const generateTokens = (user: UserPayload) => {
  const accessToken = jwt.sign(
    { userId: user._id },
    JWT_ACCESS_SECRET,
    accessTokenOptions
  );

  const refreshToken = jwt.sign(
    { userId: user._id },
    JWT_REFRESH_SECRET,
    refreshTokenOptions
  );

  return { accessToken, refreshToken };
};
