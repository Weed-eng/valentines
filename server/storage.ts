import { db } from "./db";
import {
  responses,
  type InsertResponse,
  type Response
} from "@shared/schema";

export interface IStorage {
  createResponse(response: InsertResponse): Promise<Response>;
}

export class DatabaseStorage implements IStorage {
  async createResponse(insertResponse: InsertResponse): Promise<Response> {
    const [response] = await db!.insert(responses).values(insertResponse).returning();
    return response;
  }
}

/** In-memory storage for development when DATABASE_URL is not set */
class MemoryStorage implements IStorage {
  private responses: Response[] = [];
  private nextId = 1;

  async createResponse(insertResponse: InsertResponse): Promise<Response> {
    const row: Response = {
      id: this.nextId++,
      answer: insertResponse.answer,
      createdAt: new Date(),
    };
    this.responses.push(row);
    return row;
  }
}

export const storage = db ? new DatabaseStorage() : new MemoryStorage();
