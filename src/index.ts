import express, { json, Request, Response } from "express";
import env from "./config/env";
import cors from "cors";
import allRoutes from "./routes"
// console.log("Server Testing running ");

// const app = ex

const app = express();

app.use(cors());

app.use(json());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "The APP is running damn good",
  });
});


app.use("/",allRoutes)

app.listen(env.PORT, () => {
  console.log("The APP is running succeffuly on", `http://localhost:${env.PORT}`);
});
