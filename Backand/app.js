require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const path = require("path");
const routes = require("./routes");

const port = 3001;
const app = express();

app.use(cookieParser()); // midlleWare
app.use(express.json()); // midlleWare

// app.use(express.static("../frontend/dist"));

// API маршруты
app.use("/", routes);

// // Используем абсолютный путь к статическим файлам
// app.use(express.static(path.join(__dirname, "../frontend/dist")));

// // Маршрут для SPA - все остальные запросы направляем на index.html
// app.use((req, res) => {
//   res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
// });

mongoose.connect(process.env.DB_CONNECTION_STRING).then(() => {
  app.listen(port, () => {
    console.log(`Server started on port ${port}`);
  });
});
