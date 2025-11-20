import express from "express";
import config from "./config.js";
import mongoose from "mongoose";
import { ValidationError } from "express-validation";
import productRoutes from "./routes/product.js";
import categoryRoutes from "./routes/category.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());
mongoose.connect(config.DB_URL).then(() => console.log("Database Connected.")).catch((error) => console.log(error));

app.use('/products',productRoutes);
app.use('/categories',categoryRoutes)


app.use((error, req, res, next) => {
    if (error instanceof ValidationError) {
        return res.status(400).json({
            code: "VALIDATION_ERROR",
            message: "Validation error",
            error: error.details
        })
    }

    return res.status(500).json({
        code: "INTERNAL_SERVER_ERROR",
        message: "INTERNAL_SERVER_ERROR"
    })
})
app.listen(config.PORT, () => {
    console.log(`Server Started.`);
});