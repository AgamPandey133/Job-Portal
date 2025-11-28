// package imports
// const  express = require('express')
import express from "express";
import dotenv from 'dotenv';
import colors from 'colors';
import cors from "cors";
import morgan from "morgan";

// file imports
import connectDB from "./config/db.js";

//routes imports
import testRoutes from "./routes/testRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import jobsRoutes from "./routes/jobsRoute.js"
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

//mongodb connection
connectDB();

//port
const PORT = process.env.PORT || 8080;
//rest objects
const app = express();

//middleware
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

//routes
app.use('/api/v1/test', testRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/job", jobsRoutes);

//validation middleware
app.use(errorMiddleware);

app.listen(PORT, () => { console.log(`Mode SERVER Running in ${process.env.DEV_MODE} at 8080`) });
