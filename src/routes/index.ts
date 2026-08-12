import { Router } from "express";
import products from "../services/products";
import users from "../services/user";
import orders from "../services/order";

const router = Router();

router.use("/users", users);

router.use("/products",products);
router.use("/orders", orders);
export default router;