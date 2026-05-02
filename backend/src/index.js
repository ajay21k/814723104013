import express from "express";
import cors from "cors";
import routes from "./routes.js";
import { Log } from "./logger.js";
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
  await Log("backend", "info", "route", "Server running");
  res.send({msg:"error occured"});
});

app.use("/api", routes);
app.use(async (err,req,res,next) => {
  console.error(err);
  await Log("backend", "error", "middleware", err.message);
  res.status(500).json({msg:"error occured"});
});

app.listen(5000, () => {
  console.log("server is on");
});