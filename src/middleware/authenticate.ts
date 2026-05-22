import { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../utils/jwt";

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const auth = req.headers.authorization;

    // console.log(auth);

    const accessToken = auth?.split(" ")[1];

    // console.log(accessToken);

    const decoded = await verifyAccessToken(accessToken as string);

    if (!decoded) {
      return res.status(401).json({
        message: "Token expired",
      });
    }
console.log(decoded)
    // @ts-ignore
    req.user = decoded;

    next();
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
