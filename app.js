const express = require("express");
const config = require("config");
const sequelize = require("./config/db");
const cookieParser = require("cookie-parser");
const exHbs = require("express-handlebars");

const mainRouter = require("./routes");
const viewRouter = require("./routes/views.route");
// const errorHadling = require("./middlewares/errors/error.hadling");
// const logger = require("./services/logger.service");

const PORT = config.get("port") ?? 3333;

const MongoClient = require("mongodb").MongoClient;
const url = "mongodb://localhost:27017/mydb";

// logger.log("info", "LOG ma'lumotlari");
// logger.error("ERROR ma'lumotlari");
// logger.debug("DEBUG ma'lumotlari");
// logger.info("INFO ma'lumotlari");
// logger.warn("Trace ma'lumotlari");

const app = express();

app.use(express.json());
app.use(cookieParser());

const hbs = exHbs.create({
  defaultLayout: "main",
  extname: "hbs",
});

app.engine("hbs", hbs.engine);
app.set("view engine", "hbs");
app.set("views", "./views");

app.use(express.static("views"));

app.use("/", viewRouter);
app.use("/api", mainRouter);

// app.use(errorHadling);

const start = async () => {
  try {
    const client = new MongoClient(url);
    await client.connect();

    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });
  } catch (e) {
    console.log(e);
  }
};

start();
