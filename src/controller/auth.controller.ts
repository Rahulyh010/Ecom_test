import { Request, Response } from "express";
import prisma from "../utils/prisma";
import bcrypt from "bcryptjs";
import { generateAccessToken, generateRfreshToken } from "../utils/jwt";
import env from "../config/env";

interface Register {
  phoneNo: string;
  // email?:string
  firstName: string;
  lastName?: string;
  password: string;
}

export const register = async (req: Request, res: Response) => {
  try {
    const body = req.body as Register;

    console.log(body);

    const anyuser = await prisma.user.findUnique({
      where: { phoneNo: body.phoneNo },
    });
    if (anyuser) {
      return res.status(409).json({
        message: "User with this number already exist",
      });
    }

    const hashedPass = await bcrypt.hash(body.password, 10);

    const newUser = await prisma.user.create({
      data: {
        password: hashedPass,
        firstName: body?.firstName,
        lastName: body?.lastName,
        phoneNo: body?.phoneNo,
      },
    });
    // const user =

    const accessToken = generateAccessToken({
      id: newUser.id,
      role: newUser.role,
    });

    const refreshToken = generateRfreshToken({ id: newUser.id });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: env.NODE_ENV == "production",
      sameSite: env.NODE_ENV == "production" ? "none" : "lax",
      maxAge: 7 * 60 * 60 * 1000,
    });

    res.status(200).json({
      data: newUser,
      accessToken,
      message: "Signup Was successfull, Welcome",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

interface Login {
  phoneNo: string;
  password: string;
}

export const login = async (req: Request, res: Response) => {
  try {
    const body = req.body as Register;

    console.log(body);

    const anyuser = await prisma.user.findUnique({
      where: { phoneNo: body.phoneNo },
    });
    if (!anyuser) {
      return res.status(404).json({
        message: "No user with this Phone No",
      });
    }

    const passed = await bcrypt.compare(body.password, anyuser.password);

    if (!passed) {
      return res.status(401).json({
        message: "Invalid Password",
      });
    }

    const accessToken = generateAccessToken({
      id: anyuser.id,
      role: anyuser.role,
    });

    const refreshToken = generateRfreshToken({ id: anyuser.id });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: env.NODE_ENV == "production",
      sameSite: env.NODE_ENV == "production" ? "none" : "lax",
      maxAge: 7 * 60 * 60 * 1000,
    });

    //   const newUser = await prisma.user.create({
    //     data: {
    //       password: hashedPass,
    //       firstName: body?.firstName,
    //       lastName: body?.lastName,
    //       phoneNo: body?.phoneNo,
    //     },
    //   });
    // const user =

    res.status(200).json({
      data: { ...anyuser, password: undefined },
      accessToken,
      message: "Signup Was successfull, Welcome",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    res.clearCookie("refreshToken");

    res.status(200).json({
      message: "Succeffully Logged Out",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

//   export const refreshToken = async (req: Request, res: Response) => {
//     try {
//     //   const body = req.body as Register;

//     const refreshToken = req.cookies

//     console.log(refreshToken);

// const userId = verify

//     //   console.log(body)

//       const anyuser = await prisma.user.findUnique({
//         where: { id: body.phoneNo },
//       });
//       if (!anyuser) {
//         return res.status(404).json({
//           message: "No user with this Phone No",
//         });
//       }

//       const passed = await bcrypt.compare(body.password, anyuser.password);

//       if(!passed){
//         return res.status(401).json({
//             message:"Invalid Password"
//         })
//       }

//       const accessToken = generateAccessToken({id:anyuser.id, role: anyuser.role});

//     //   const refreshToken = generateRfreshToken({id: anyuser.id})

//       res.cookie("refreshToken", refreshToken, {
//         httpOnly: true,
//         secure: env.NODE_ENV=="production",
//         sameSite: env.NODE_ENV=="production" ? "none" : "lax",
//         maxAge: 7 * 60 * 60 * 1000
//     })

//     //   const newUser = await prisma.user.create({
//     //     data: {
//     //       password: hashedPass,
//     //       firstName: body?.firstName,
//     //       lastName: body?.lastName,
//     //       phoneNo: body?.phoneNo,
//     //     },
//     //   });
//       // const user =

//       res.status(200).json({
//         data: {...anyuser, password: undefined},
//         accessToken,
//         message: "Signup Was successfull, Welcome",
//       });
//     } catch (error) {

//       console.log(error);

//       res.status(500).json({
//           message:"Internal Server Error"
//       })
//     }
//   };
