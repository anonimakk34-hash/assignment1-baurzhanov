# Assignment 1 — Products REST API (Pure Node.js)

- **Full Name:** Yelzhan Baurzhanov
- **Group:** SE-2535
- **Last digit of Student ID:** 4
- **Variant:** 4 — Products (`/api/products`), filtered by `category`

## How to Install and Run

This project uses only Node.js built-in modules (`http`, `fs/promises`, `path`, `url`, `crypto`) with zero runtime dependencies.

```bash
npm install
npm start       # runs node src/server.js
npm run dev     # runs node --watch src/server.js
```

The server listens on `process.env.PORT` or port `3000` by default (`http://localhost:3000`).

## Endpoints

| Method | Path            | Description                                                                    | `curl` Example                                                   |
| :----- | :-------------- | :----------------------------------------------------------------------------- | :--------------------------------------------------------------- |
| `GET`  | `/`             | API info (author, group, variant, endpoints)                                   | `curl http://localhost:3000/`                                    |
| `GET`  | `/api/products` | List all products (optional `?category=<value>`, case-insensitive exact match) | `curl "http://localhost:3000/api/products?category=electronics"` |

| `GET` | `/api/products/:id` | Get a single product by UUID | `curl http://localhost:3000/api/products/b1a7c4e0-2d3f-4a8b-9c1e-7f6a5b4c3d01` |

| `POST` | `/api/products` | Create a new product (`201` + `Location` header) | `curl -X POST http://localhost:3000/api/products -H "Content-Type: application/json" -d '{"name":"Wireless Mouse","category":"Accessories","price":24.99,"inStock":true}'` |
| `PUT` | `/api/products/:id` | Replace a product (all required fields must be sent) | `curl -X PUT http://localhost:3000/api/products/b1a7c4e0-2d3f-4a8b-9c1e-7f6a5b4c3d01 -H "Content-Type: application/json" -d '{"name":"Mechanical Keyboard Pro","category":"Electronics","price":109.99,"inStock":true}'` |
| `PATCH` | `/api/products/:id` | Partially update a product | `curl -X PATCH http://localhost:3000/api/products/b1a7c4e0-2d3f-4a8b-9c1e-7f6a5b4c3d01 -H "Content-Type: application/json" -d '{"price":79.99}'` |
| `DELETE` | `/api/products/:id` | Delete a product (`204` empty body) | `curl -X DELETE http://localhost:3000/api/products/b1a7c4e0-2d3f-4a8b-9c1e-7f6a5b4c3d01` |

## Postman Collection

The exported Postman Collection v2.1 is located at `postman/assignment1.postman_collection.json` and includes all 7 endpoints plus 4 error cases (invalid JSON, validation error, `404` not found, and `405` method not allowed).

## AI Usage Statement

I used Gemini to plan the modular architecture, draft and debug the Node.js boilerplate, structure the Postman test cases, and format this README. I ran, tested, and verified the API locally in Postman and the browser.
