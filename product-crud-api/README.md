# Product CRUD API

A simple product CRUD API built with Express.js. Data is stored in memory, so it resets when the server restarts.

## Setup

```bash
npm install
npm start
```

Server runs on `http://localhost:3000`.

## Endpoints

| Method | Endpoint         | Description          |
|--------|------------------|----------------------|
| POST   | /products        | Create a product     |
| GET    | /products        | Get all products     |
| GET    | /products/:id    | Get a product by ID  |
| PUT    | /products/:id    | Update a product     |
| DELETE | /products/:id    | Delete a product     |

## Product fields

- `name` (string, required)
- `price` (number, required)
- `description` (string, optional)
- `quantity` (integer, optional, default 0)

## Example

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Laptop","price":450000,"description":"14 inch","quantity":5}'
```
