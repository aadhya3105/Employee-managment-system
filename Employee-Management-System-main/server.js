const express = require("express");
import  connectDB  from "./config/db.js";
import employeeRoutes from "./routes/employe.routes.js";

const app = express();

app.use(express.json());

app.use("/api/v1", employeeRoutes);

app.listen(process.env.PORT || 