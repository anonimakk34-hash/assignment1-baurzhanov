import {
  getInfo,
  listProducts,
  getProductById,
  createProduct,
  replaceProduct,
  updateProduct,
  deleteProduct,
} from "./handlers.js";
import { sendError, sendJson } from "./utils.js";

function sendMethodNotAllowed(res, allowed) {
  sendJson(
    res,
    405,
    { error: { status: 405, message: "Method not allowed" } },
    { Allow: allowed.join(", ") },
  );
}

export async function route(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const { pathname, searchParams } = url;
  const method = req.method;

  if (pathname === "/") {
    if (method === "GET") return getInfo(req, res);
    return sendMethodNotAllowed(res, ["GET"]);
  }

  if (pathname === "/api/products") {
    if (method === "GET") return listProducts(req, res, { searchParams });
    if (method === "POST") return createProduct(req, res);
    return sendMethodNotAllowed(res, ["GET", "POST"]);
  }

  const itemMatch = pathname.match(/^\/api\/products\/([^/]+)$/);
  if (itemMatch) {
    const id = decodeURIComponent(itemMatch[1]);
    if (method === "GET") return getProductById(req, res, { id });
    if (method === "PUT") return replaceProduct(req, res, { id });
    if (method === "PATCH") return updateProduct(req, res, { id });
    if (method === "DELETE") return deleteProduct(req, res, { id });
    return sendMethodNotAllowed(res, ["GET", "PUT", "PATCH", "DELETE"]);
  }

  sendError(res, 404, "Not found");
}
