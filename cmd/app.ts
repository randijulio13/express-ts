import express, { Request, Response } from "express";
import routers from "@/http/routers";
import cors from "cors";
import config from "@/config";
import { errorHandler } from "@/middlewares/error.middleware";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/", routers);
app.use(errorHandler);
app.use("/*splat", (_req: Request, res: Response) => {
  res.status(404).json({ message: "Not Found" });
});

const server = app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
  console.log(`🚀 To start job workers, run: npm run worker:dev`);
});

server.on("error", (err: Error & { code?: string }) => {
  console.error(err.message);
  process.exit(1);
});
