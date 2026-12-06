import { Router } from "express";
import {
  listProducts,
  listTopRatedProducts,
  listCategories,
  getProduct,
} from "./products.controller.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
const router = Router();
router.get("/", asyncHandler(listProducts));
router.get("/categories", asyncHandler(listCategories));
router.get("/top-rated", asyncHandler(listTopRatedProducts));
router.get("/:id", asyncHandler(getProduct));
export default router;
