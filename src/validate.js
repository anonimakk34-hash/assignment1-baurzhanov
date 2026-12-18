import { HttpError } from "./utils.js";

export function validateProduct(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || Object.hasOwn(body, "name")) {
    if (body.name === undefined) {
      errors.push("name is required");
    } else if (typeof body.name !== "string" || body.name.trim().length === 0) {
      errors.push("name must be a non-empty string");
    } else {
      data.name = body.name.trim();
    }
  }

  if (!partial || Object.hasOwn(body, "category")) {
    if (body.category === undefined) {
      errors.push("category is required");
    } else if (
      typeof body.category !== "string" ||
      body.category.trim().length === 0
    ) {
      errors.push("category must be a non-empty string");
    } else {
      data.category = body.category.trim();
    }
  }

  if (!partial || Object.hasOwn(body, "price")) {
    if (body.price === undefined) {
      errors.push("price is required");
    } else if (
      typeof body.price !== "number" ||
      !Number.isFinite(body.price) ||
      body.price < 0
    ) {
      errors.push("price must be a number >= 0");
    } else {
      data.price = body.price;
    }
  }

  if (Object.hasOwn(body, "inStock") && body.inStock !== undefined) {
    if (typeof body.inStock !== "boolean") {
      errors.push("inStock must be a boolean");
    } else {
      data.inStock = body.inStock;
    }
  }

  if (errors.length > 0) {
    throw new HttpError(400, "Validation failed", errors);
  }

  return data;
}
