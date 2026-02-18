const express = require("express");
const cors = require("cors");
require("dotenv").config();
const path = require("path");

// routers
const authRouter = require("./router/auth.routes");
const categoryRouter = require("./router/category.routes");
const imageRouter = require("./router/image.routes");

const app = express();

app.use(cors());
app.use(express.json());

// static image folder
app.use("/upload", express.static(path.join(__dirname, "upload")));

// routers
app.use(authRouter);
app.use(categoryRouter);
app.use(imageRouter);

const PORT = process.env.PORT || 4001;

app.listen(PORT, () => {
  console.log("Server running at PORT:", PORT);
});


// 🔹 Test endpoint — kodni buzmaydi
app.get("/test", (req, res) => {
  res.send("Backend ishlayapti!");
});
