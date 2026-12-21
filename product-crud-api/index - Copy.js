const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory storage
let products = [];
let nextId = 1;

// Validate product payload. Returns an error message or null.
function validate(body, partial = false) {
  const { name, price, description, quantity } = body;

  if (!partial || name !== undefined) {
    if (typeof name !== "string" || name.trim() === "") {
      return "name is required and must be a non-empty string";
    }
  }
  if (!partial || price !== undefined) {
    if (typeof price !== "number" || price < 0) {
      return "price is required and must be a non-negative number";
    }
  }
  if (description !== undefined && typeof description !== "string") {
    return "description must be a string";
  }
  if (quantity !== undefined && (!Number.isInteger(quantity) || quantity < 0)) {
    return "quantity must be a non-negative integer";
  }
  return null;
}

// CREATE a product
app.post("/products", (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ message: error });

  const { name, price, description = "", quantity = 0 } = req.body;
  const product = {
    id: nextId++,
    name: name.trim(),
    price,
    description,
    quantity,
    createdAt: new Date().toISOString(),
  };
  products.push(product);
  res.status(201).json(product);
});

// READ all products
app.get("/products", (req, res) => {
  res.status(200).json(products);
});

// READ one product by ID
app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.status(200).json(product);
});

// UPDATE a product
app.put("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });

  const error = validate(req.body, true);
  if (error) return res.status(400).json({ message: error });

  const { name, price, description, quantity } = req.body;
  if (name !== undefined) product.name = name.trim();
  if (price !== undefined) product.price = price;
  if (description !== undefined) product.description = description;
  if (quantity !== undefined) product.quantity = quantity;
  product.updatedAt = new Date().toISOString();

  res.status(200).json(product);
});

// DELETE a product
app.delete("/products/:id", (req, res) => {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  const [deleted] = products.splice(index, 1);
  res.status(200).json({ message: "Product deleted", product: deleted });
});

// Handle malformed JSON and other errors
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON body" });
  }
  res.status(500).json({ message: "Internal server error" });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

module.exports = app;
