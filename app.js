const path = require("node:path");
const express = require("express");
const indexRouter = require("./routes/indexRouter");
const app = express();

const port = process.env.PORT;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use("/", indexRouter);

app.use((err, req, res, next) => {
  console.log(err);
  res
    .status(err.statusCode || 500)
    .send(err.message || "Internal Server Error");
});
app.listen(port, () => {
  console.log(`server listening on port ${port}`);
});
