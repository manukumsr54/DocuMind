import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import uploadRoutes from "./routes/upload.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "DocuMind API is Running!"
  });
});

// PDF upload route
app.use("/api/upload", uploadRoutes);

const PORT = process.env.PORT || 5000;

app.use((err, req, res, next) => {
  console.error(err.message);

  res.status(400).json({
    success: false,
    message: err.message || "File upload failed."
  });
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});