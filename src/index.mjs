//Librerias
import "rootpath";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import bodyParser from "body-parser";

//Archivos de configuración propios
import config from "./middlewares/config.mjs";
import errorHandler from "./middlewares/error-handler.mjs";

// archivos que procesan las entidades (tablas) del proyecto
import ProductoController from "./controllers/producto.controller.mjs";

// se instancia el servidor
const app = express();

// middleware
app.use(morgan("dev"));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cors());

// rutas
app.use("/producto", ProductoController);

app.use(errorHandler);

// inicia el servidor
app.listen(config.PORT, function () {
  console.log("Server listening on port ", config.PORT);
});