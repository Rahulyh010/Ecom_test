import { Router } from "express";
import {
  creatProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../controller/product.controller";
import { authenticate } from "../middleware/authenticate";

const router = Router();

router.post("/", authenticate, creatProduct);

router.put("/:id", authenticate, updateProduct);

router.delete("/:id", authenticate, deleteProduct);

router.get("/", getProducts);

export default router;
