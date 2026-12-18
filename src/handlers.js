import { randomUUID } from "node:crypto";
import { readAll, writeAll } from "./storage.js";
import { validateProduct } from "./validate.js";
import { HttpError, parseBody, sendJson } from "./utils.js";

export async function getInfo(req, res) {
  sendJson(res, 200, {
    fullName: "Yelzhan Baurzhanov",
    group: "SE-2535",
    variant: 4,
    resource: "products",
    endpoints: [
      "GET /",
      "GET /api/products",
      "GET /api/products?category=<value>",
      "GET /api/products/:id",
      "POST /api/products",
      "PUT /api/products/:id",
      "PATCH /api/products/:id",
      "DELETE /api/products/:id",
    ],
  });
}

export async function listProducts(req, res, { searchParams }) {
  const products = await readAll();
  const category = searchParams.get("category");

  const filtered =
    category !== null && category !== ""
      ? products.filter(
          (p) => p.category.toLowerCase() === category.toLowerCase(),
        )
      : products;

  sendJson(res, 200, { count: filtered.length, data: filtered });
}

export async function getProductById(req, res, { id }) {
  const products = await readAll();
  const product = products.find((p) => p.id === id);

  if (!product) {
    throw new HttpError(404, "Product not found");
  }

  sendJson(res, 200, { data: product });
}

export async function createProduct(req, res) {
  const body = await parseBody(req);
  const validated = validateProduct(body, { partial: false });
  const now = new Date().toISOString();

  const product = {
    id: randomUUID(),
    ...validated,
    createdAt: now,
    updatedAt: now,
  };

  const products = await readAll();
  products.push(product);
  await writeAll(products);

  sendJson(
    res,
    201,
    { data: product },
    { Location: `/api/products/${product.id}` },
  );
}

export async function replaceProduct(req, res, { id }) {
  const products = await readAll();
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    throw new HttpError(404, "Product not found");
  }

  const body = await parseBody(req);
  const validated = validateProduct(body, { partial: false });
  const existing = products[index];

  const updated = {
    id: existing.id,
    ...validated,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  products[index] = updated;
  await writeAll(products);

  sendJson(res, 200, { data: updated });
}

export async function updateProduct(req, res, { id }) {
  const products = await readAll();
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    throw new HttpError(404, "Product not found");
  }

  const body = await parseBody(req);
  const validated = validateProduct(body, { partial: true });
  const existing = products[index];

  const updated = {
    ...existing,
    ...validated,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  products[index] = updated;
  await writeAll(products);

  sendJson(res, 200, { data: updated });
}

export async function deleteProduct(req, res, { id }) {
  const products = await readAll();
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    throw new HttpError(404, "Product not found");
  }

  products.splice(index, 1);
  await writeAll(products);

  sendJson(res, 204);
}
