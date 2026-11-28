import express, { NextFunction, Response } from "express";
import cors from "cors";
import productRoutes from "./routes/productRoute.js"
import categoryRoutes from "./routes/categoryRoute.js"
import orderRoutes from "./routes/orderRoutes.js"
import authRoute from "./routes/authRoute.js"

export function createApp() {
    const app = express();
    app.disable("x-powered-by");

    app.use((_req,
        res: Response,
        next: NextFunction) => {
        res.setHeader("X-Content-Type-Options", "nosniff");
        res.setHeader("X-Frame-Options", "DENY");
        res.setHeader("Referrer-Policy", "no-referrer");
        next();
    });

    app.use(cors({
        origin: process.env.CORS_ORIGINS?.split(",").map((origin) => origin.trim()).filter(Boolean) || [
            'https://seafood-liard.vercel.app',
            'https://seafood-git-main-nlan4670-1022s-projects.vercel.app',
            'http://localhost:5173'
        ],
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
        allowedHeaders: ['Content-Type', 'Authorization']
    }));
    app.use(express.json());

    // api
    app.use("/api/products", productRoutes);
    app.use("/api/categories", categoryRoutes);
    app.use("/api/orders", orderRoutes);
    app.use("/api/users", authRoute);


    //test api
    app.get('/health', (_req, res: Response) => {
        res.json({ status: 'ok' });
    });

    return app;
}