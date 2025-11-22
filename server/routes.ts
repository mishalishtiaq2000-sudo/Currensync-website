import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/currencies", async (req, res) => {
    try {
      const { search } = req.query;
      
      if (search && typeof search === "string") {
        const currencies = await storage.searchCurrencies(search);
        return res.json(currencies);
      }
      
      const currencies = await storage.getAllCurrencies();
      res.json(currencies);
    } catch (error) {
      console.error("Error fetching currencies:", error);
      res.status(500).json({ error: "Failed to fetch currencies" });
    }
  });

  app.get("/api/countries", async (req, res) => {
    try {
      const { search } = req.query;
      
      if (search && typeof search === "string") {
        const countries = await storage.searchCountries(search);
        return res.json(countries);
      }
      
      const countries = await storage.getAllCountries();
      res.json(countries);
    } catch (error) {
      console.error("Error fetching countries:", error);
      res.status(500).json({ error: "Failed to fetch countries" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
