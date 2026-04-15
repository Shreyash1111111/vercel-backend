// ================= CORE MODULES =================
const path = require("path");

// ================= EXTERNAL MODULES =================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// ================= LOCAL MODULES =================
const errorsController = require("./controllers/errors");
const todoItemsRouter = require("./routes/todoItemsRouter");

// ================= DATABASE PATH =================
const DB_path =
  "mongodb+srv://root:%40Shreyash2004@completescoding.q76k70j.mongodb.net/todo?retryWrites=true&w=majority";

// ================= APP INITIALIZATION =================
const app = express();

// ================= MIDDLEWARE (ORDER IS IMPORTANT) =================

// 1️⃣ Enable CORS
app.use(cors());

// 2️⃣ Parse JSON body (VERY IMPORTANT for POST)
app.use(express.json());

// 3️⃣ Parse URL-encoded data
app.use(express.urlencoded({ extended: false }));

// ================= ROUTES =================
app.use("/api/todo", todoItemsRouter);

// ================= 404 PAGE =================
app.use(errorsController.pageNotFound);

// ================= SERVER =================
const PORT = 3004;

mongoose
  .connect(DB_path)
  .then(() => {
    console.log("✅ Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("❌ MongoDB Connection Error:", err);
  });