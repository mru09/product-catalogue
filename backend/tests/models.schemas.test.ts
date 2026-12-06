import { Product } from "../src/models/Product.js";
import { Rating } from "../src/models/Rating.js";
import { User } from "../src/models/User.js";

it("requires catalogue fields and keeps price and average rating in range", () => {
  const missingFields = new Product().validateSync();
  const outOfRange = new Product({
    title: "Lamp",
    category: "Lighting",
    price: -1,
    averageRating: 6,
  }).validateSync();

  expect(missingFields?.errors.title).toBeDefined();
  expect(missingFields?.errors.category).toBeDefined();
  expect(missingFields?.errors.price).toBeDefined();
  expect(outOfRange?.errors.price).toBeDefined();
  expect(outOfRange?.errors.averageRating).toBeDefined();
});

it("requires user identity and credentials", () => {
  const validationError = new User().validateSync();

  expect(validationError?.errors.name).toBeDefined();
  expect(validationError?.errors.email).toBeDefined();
  expect(validationError?.errors.passwordHash).toBeDefined();
});

it("requires both rating references and an integer score from 1 to 5", () => {
  const missingReferences = new Rating({ rating: 5 }).validateSync();
  const invalidScore = new Rating({
    user: "507f1f77bcf86cd799439011",
    product: "507f1f77bcf86cd799439012",
    rating: 4.5,
  }).validateSync();

  expect(missingReferences?.errors.user).toBeDefined();
  expect(missingReferences?.errors.product).toBeDefined();
  expect(invalidScore?.errors.rating).toBeDefined();
});
