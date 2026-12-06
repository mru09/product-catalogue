import { model, Schema } from "mongoose";

const productSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, index: true },
    image: { type: String },
    averageRating: { type: Number, default: 0, min: 0, max: 5 }
  },
  { timestamps: true }
);

export const Product = model("Product", productSchema);
