import type { VercelRequest, VercelResponse } from "@vercel/node";
import { storage } from "../server/storage";
import { api } from "../shared/routes";
import { z } from "zod";

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  res.setHeader("Content-Type", "application/json");

  if (req.method !== "POST") {
    res.status(405).json({ message: "Method not allowed" });
    return;
  }

  try {
    const input = api.responses.create.input.parse(req.body);
    const response = await storage.createResponse(input);
    res.status(201).json(response);
  } catch (err) {
    if (err instanceof z.ZodError) {
      res.status(400).json({
        message: err.errors[0].message,
        field: err.errors[0].path.join("."),
      });
    } else {
      res.status(500).json({ message: "Internal server error" });
    }
  }
}
