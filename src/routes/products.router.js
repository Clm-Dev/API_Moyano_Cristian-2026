import { Router } from "express";

const router = Router();

import {
    getProducts,
    getProductByid,
    createProduct,
    updateProduct,
    deleteProduct
} from "../controllers/products.controller.js";


router.get("/", getProducts);
router.get("/:id", getProductByid);
router.post("/", createProduct);
router.put("/:id", updateProduct)
router.delete("/:id", deleteProduct)

export default router;