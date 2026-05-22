import { Request, Response } from "express";
import prisma from "../utils/prisma";

export const createPurchase = async (req: Request, res: Response) => {
  try {
    const userId = req.user.id;

    if (!userId) {
      return res.status(401).json({
        message: "The user dont exist",
      });
    }
    const body = req.body as {
      totalPrice: number;
      productId: number;
      purchasedById: string;
      paidAt: any;
    };

    const newPurchase = await prisma.purchase.create({
      data: {
        ...body,
        paidAt: new Date(Date.now()),
        paid: true,
      },
    });

    res.status(200).json({
      message: "New Purchase Created Succeffuly",
      data : newPurchase
    });

    // const body = {};
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "The internal Server error",
    });
  }
};



// Done Time Not sufficient but completed as much as possible 
