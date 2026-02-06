import express from "express";
import type { Request, Response } from "express";
import { prisma } from "../db";
import { postSchema } from "../schema/post.schema";

export const postRoute = express.Router();

postRoute.post("/", async (req: Request, res: Response) => {
  const { data, success } = postSchema.safeParse(req.body);
  if (!success) {
    return res.status(400).json({ error: data });
  }
  if (!data.title || !data.description) {
    return res.status(400).json({ error: "Missing title or description" });
  }
  const post = await prisma.post.create({
    data: {
      title: data.title,
      description: data.description,
    },
  });
  return res.status(200).json({ post });
});

postRoute.get("/", async (req: Request, res: Response) => {
  const posts = await prisma.post.findMany();
  return res.status(200).json({ posts });
});
