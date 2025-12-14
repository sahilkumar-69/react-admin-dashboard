import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import bodyParser from "body-parser";
import clientRoutes from "./routes/client.routes.js";
import managementRoutes from "./routes/management.routes.js";
import salesRoutes from "./routes/sales.routes.js";
import generalRoutes from "./routes/general.routes.js";
import mongoose from "mongoose";

const app = express();

// configurations

dotenv.config();
app.use(express.json());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(morgan("common"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// routes
app.use("/client", clientRoutes);
app.use("/management", managementRoutes);
app.use("/sales", salesRoutes);
app.use("/general", generalRoutes);

// mongoose setup
const PORT = process.env.PORT || 8909;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log("Server is running on PORT: " + PORT);
    });
  })
  .catch((error) => {
    console.error("Error while connecting to mongodb", error);
  });
