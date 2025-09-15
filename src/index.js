import express from "express";
import dotenv from "dotenv";
import medicationRoute from "./routes/medicationRoute.js";
import categoryRoute from "./routes/categoryRoute.js";
import supplierRoute from "./routes/supplierRoute.js";

dotenv.config();

const app = express();
app.use(express.json());

// routes
app.use("/api/suppliers", supplierRoute);
app.use("/api/categories", categoryRoute);
app.use("/api/medications", medicationRoute);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
