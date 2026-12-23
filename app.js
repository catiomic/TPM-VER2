// Membuat dan mengonfigurasi aplikasi Express; server.js bertugas menyalakannya.
import express from "express";
import cors from "cors";
import { appConfig } from "./src/config/app.config.js";
import apiRoutes from "./src/routes/index.js";
import { errorHandler } from "./src/middlewares/errorHandler.js";
import { createHttpError } from "./src/utils/response.js";

const app = express();
app.use(cors({ origin: [appConfig.clientOrigin, "http://localhost:5500", "http://127.0.0.1:5500"] }));
app.use(express.json());
app.use(express.static("public"));
app.use("/api", apiRoutes);
app.use((req, res, next) => next(createHttpError(404, "Endpoint tidak ditemukan.")));
app.use(errorHandler);

export default app;
