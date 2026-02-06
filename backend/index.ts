import express from "express";
import { prisma } from "./db";
import { postSchema } from "./schema/post.schema";
import { postRoute } from "./route/post.route";
import cors from "cors";
const app = express();

app.use(cors());
app.use(express.json());
app.use("/post", postRoute);
app.use("/post", postRoute);

app.listen(5000, () => {
  console.log("Server started on port 5000");
});
