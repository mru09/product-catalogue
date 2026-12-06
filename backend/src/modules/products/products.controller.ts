import type { Request, Response } from "express";
import { Product } from "../../models/Product.js";

function buildProductFilter(query: Request["query"]) {
  const filter: Record<string, unknown> = {};
  if (query.category) filter.category = String(query.category);
  if (query.q) {
    const q = String(query.q).trim().slice(0, 100);
    filter.title = { $regex: q, $options: "i" };
  }
  return filter;
}

export async function listProducts(req: Request, res: Response) {
  const products = await Product.find(buildProductFilter(req.query))
    .sort({ category: 1, title: 1 })
    .limit(100)
    .lean();
  res.json(products);
}

export async function listTopRatedProducts(req: Request, res: Response) {
  const filter = buildProductFilter(req.query);
  filter.averageRating = { $gt: 3 };
  const products = await Product.find(filter)
    .sort({ averageRating: -1, title: 1 })
    .lean();
  res.json(products);
}

export async function listCategories(_req: Request, res: Response) {
  res.json(await Product.distinct("category"));
}

export async function getProduct(req: Request, res: Response) {
  const product = await Product.findById(req.params.id).lean();
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
}
