import jwt from "jsonwebtoken";
import env from "../config/env";

// const accessKey =

export const generateAccessToken = (payload: { id: string; role: string }) => {
  return jwt.sign(payload, env.ACCESS_KEY!, { expiresIn: "15m" });
};

export const generateRfreshToken = (payload: { id: string }) => {
  return jwt.sign(payload, env.REFRESH_KEY!, { expiresIn: "7d" });
};

export const verifyAccessToken = async (token: string) => {
  const decoded = jwt.verify(token, env.ACCESS_KEY!);
  return decoded;
};

export const generteRefreshToken = async (token: string) => {
  const decoded = jwt.verify(token, env.REFRESH_KEY!);
  return decoded
};
