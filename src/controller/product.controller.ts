import { Request, Response } from "express";
import prisma from "../utils/prisma";

interface Product {
  title: string;
  description: string;
  price: number;
  slug: string;
}

export const creatProduct = async (req: Request, res: Response) => {
  try {
    const body = req.body as Product;
    const user = await req.user;
    const product = await prisma.product.create({
      data: {
        description: body.description,
        slug: body.slug,
        title: body.title,
        createdById: user.id,
        price: body.price,
      },
    });

    res.status(200).json({
      message: "Created A new Product",
      data: product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Internal Server error",
    });
  }
};

interface Filter {
  searchTerm: string;
  minPrice: number;
  maxPrice: number;
  createdById?: string;
  page: number;
  limit: number;
}

export const getProducts = async (req: Request, res: Response) => {
  try {
    // const body = req.bod

    console.log("searching====>")
    const query = req.query as unknown as Filter;
    const page = query.page ? Number(query.page) : 1;
    const limit = query?.limit ? Number(query.limit) : 10
    const searchTerm = query.searchTerm;

    const products = await prisma.product.findMany({
      where: {
        title: {
          contains: searchTerm,
          mode: "insensitive",
        },
        price: {
          gte: query.minPrice ?? 0,
          lte: query.maxPrice ?? 99999,
        },
      },
      skip: (page - 1) * limit,
      take: limit,
      select:{
        title:true,
        price: true,
        slug:true,
        id: true
      }
    }, 
    
);

    res.status(200).json({
      data: products,
      message: "Succeffuly Fetched the products",
    });
  } catch (error) {
    console.log(error);
    res.status(200).json({
      message: "get Products",
    });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        message: "Where is the ID broo ??",
      });
    }
    await prisma.product.delete({
      where: {
        id: id as string,
      },
    });

    res.status(200).json({
      message: "The Product is successfully deleted ",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server error",
    });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const body = req.body as Product;
    const user = req.user;

    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        mesaage: "Get the ID first man",
      });
    }

    const product = await prisma.product.update({
      where: {
        id: id,
        createdById: user.id,
      },
      data: {
        description: body.description,
        slug: body.slug,
        title: body.title,
        createdById: user.id,
        price: body.price,
      },
    });

    res.status(200).json({
      message: "Created A new Product",
      data: product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Internal Server error",
    });
  }
};
