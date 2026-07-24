import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import authRouter from "./routers/auth.js";
import { swaggerDocs } from "./swagger.js";

const app = express();
const PORT = 3001;

app.use(cors());

app.use(express.json());

app.use("/auth", (req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});

app.use("/auth", authRouter);

swaggerDocs(app, PORT);

app.listen(PORT, () => {
    console.log(`Servidor levantado en el Puerto: ${PORT}`);
});