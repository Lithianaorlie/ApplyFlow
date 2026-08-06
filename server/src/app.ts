import express, { Request, Response } from "express";

const app = express();

app.use(express.json());

app.get("/api/health", (_request: Request, response: Response) => {
  response.status(200).json({
    status: "ok",
    message: "ApplyFlow API is running",
  });
});

export default app;