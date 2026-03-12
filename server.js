import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import {sequelize} from "./models/index.js";

import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import dprRoutes from "./routes/dprRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth",authRoutes);
app.use("/projects",projectRoutes);
app.use("/projects",dprRoutes);

sequelize.sync().then(()=>{

app.listen(process.env.PORT,()=>{

console.log(`Server running on port ${process.env.PORT}`);

});

});
