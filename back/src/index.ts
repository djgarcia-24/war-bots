import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

dotenv.config();
const { MONGO_USERNAME, MONGO_PASSWORD, MONGO_HOSTNAME, MONGO_PORT, MONGO_DB } = process.env;

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/api/v1/tienda/health", (_req, res) => {
  res.status(200).json({ success: true, message: "Tienda activa", data: [] });
});

try {
  await mongoose.connect(`mongodb://${MONGO_USERNAME}:${MONGO_PASSWORD}@${MONGO_HOSTNAME}:${MONGO_PORT}/${MONGO_DB}?authSource=admin`);
  console.log("MongoDB conectado");
} catch (err) {
  console.error(err);
}

const port = process.env.PORT || 3005;
app.listen(port, () => console.log(`API en http://localhost:${port}`));