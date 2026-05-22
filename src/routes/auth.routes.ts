import { defineDmmfProperty } from "@prisma/client/runtime/library";
import { Router } from "express";
import { login, register } from "../controller/auth.controller";

const router = Router();

router.post("/register", register);
router.post("/login", login);


export default router;
