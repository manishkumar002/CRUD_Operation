const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
const env = require("dotenv");

const PORT = process.env.PORT || 8000;
const authRouter = require("./Routers/auth/authRouter");
const contentRouter = require("./Routers/content/contentRouter");
const commentRouter = require("./Routers/comment/commentRouter");
app.use(bodyParser.json());
app.use(express.json());
app.use(cors());
env.config();
require("./config/db");
app.use("/api", authRouter);
app.use("/content", contentRouter);
app.use("/comment", commentRouter);

app.use("/api/img", express.static("./public/upload"));

app.listen(PORT, () => {
  console.log("server is running :" + PORT);
});
