import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertVehicleSchema,
  insertDriverSchema,
  insertMaintenanceSchema,
  insertTripSchema,
  insertFuelRecordSchema,
} from "@shared/schema";

// Create partial schemas for PATCH operations
const updateVehicleSchema = insertVehicleSchema.partial();
const updateDriverSchema = insertDriverSchema.partial();
const updateMaintenanceSchema = insertMaintenanceSchema.partial();
const updateTripSchema = insertTripSchema.partial();
const updateFuelRecordSchema = insertFuelRecordSchema.partial();

export async function registerRoutes(app: Express): Promise<Server> {
  // Vehicles
  app.get("/api/vehicles", async (_req, res) => {
    const vehicles = await storage.getVehicles();
    res.json(vehicles);
  });

  app.get("/api/vehicles/:id", async (req, res) => {
    const vehicle = await storage.getVehicle(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }
    res.json(vehicle);
  });

  app.post("/api/vehicles", async (req, res) => {
    try {
      const data = insertVehicleSchema.parse(req.body);
      const vehicle = await storage.createVehicle(data);
      res.status(201).json(vehicle);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/vehicles/:id", async (req, res) => {
    try {
      const data = updateVehicleSchema.parse(req.body);
      const vehicle = await storage.updateVehicle(req.params.id, data);
      if (!vehicle) {
        return res.status(404).json({ message: "Vehicle not found" });
      }
      res.json(vehicle);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/vehicles/:id", async (req, res) => {
    const success = await storage.deleteVehicle(req.params.id);
    if (!success) {
      return res.status(404).json({ message: "Vehicle not found" });
    }
    res.status(204).send();
  });

  // Drivers
  app.get("/api/drivers", async (_req, res) => {
    const drivers = await storage.getDrivers();
    res.json(drivers);
  });

  app.get("/api/drivers/:id", async (req, res) => {
    const driver = await storage.getDriver(req.params.id);
    if (!driver) {
      return res.status(404).json({ message: "Driver not found" });
    }
    res.json(driver);
  });

  app.post("/api/drivers", async (req, res) => {
    try {
      const data = insertDriverSchema.parse(req.body);
      const driver = await storage.createDriver(data);
      res.status(201).json(driver);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/drivers/:id", async (req, res) => {
    try {
      const data = updateDriverSchema.parse(req.body);
      const driver = await storage.updateDriver(req.params.id, data);
      if (!driver) {
        return res.status(404).json({ message: "Driver not found" });
      }
      res.json(driver);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/drivers/:id", async (req, res) => {
    const success = await storage.deleteDriver(req.params.id);
    if (!success) {
      return res.status(404).json({ message: "Driver not found" });
    }
    res.status(204).send();
  });

  // Maintenance
  app.get("/api/maintenance", async (_req, res) => {
    const maintenance = await storage.getMaintenanceRecords();
    res.json(maintenance);
  });

  app.get("/api/maintenance/:id", async (req, res) => {
    const maintenance = await storage.getMaintenance(req.params.id);
    if (!maintenance) {
      return res.status(404).json({ message: "Maintenance record not found" });
    }
    res.json(maintenance);
  });

  app.post("/api/maintenance", async (req, res) => {
    try {
      const data = insertMaintenanceSchema.parse(req.body);
      const maintenance = await storage.createMaintenance(data);
      res.status(201).json(maintenance);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/maintenance/:id", async (req, res) => {
    try {
      const data = updateMaintenanceSchema.parse(req.body);
      const maintenance = await storage.updateMaintenance(req.params.id, data);
      if (!maintenance) {
        return res.status(404).json({ message: "Maintenance record not found" });
      }
      res.json(maintenance);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/maintenance/:id", async (req, res) => {
    const success = await storage.deleteMaintenance(req.params.id);
    if (!success) {
      return res.status(404).json({ message: "Maintenance record not found" });
    }
    res.status(204).send();
  });

  // Trips
  app.get("/api/trips", async (_req, res) => {
    const trips = await storage.getTrips();
    res.json(trips);
  });

  app.get("/api/trips/:id", async (req, res) => {
    const trip = await storage.getTrip(req.params.id);
    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }
    res.json(trip);
  });

  app.post("/api/trips", async (req, res) => {
    try {
      const data = insertTripSchema.parse(req.body);
      const trip = await storage.createTrip(data);
      res.status(201).json(trip);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/trips/:id", async (req, res) => {
    try {
      const data = updateTripSchema.parse(req.body);
      const trip = await storage.updateTrip(req.params.id, data);
      if (!trip) {
        return res.status(404).json({ message: "Trip not found" });
      }
      res.json(trip);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/trips/:id", async (req, res) => {
    const success = await storage.deleteTrip(req.params.id);
    if (!success) {
      return res.status(404).json({ message: "Trip not found" });
    }
    res.status(204).send();
  });

  // Fuel Records
  app.get("/api/fuel", async (_req, res) => {
    const fuelRecords = await storage.getFuelRecords();
    res.json(fuelRecords);
  });

  app.get("/api/fuel/:id", async (req, res) => {
    const fuelRecord = await storage.getFuelRecord(req.params.id);
    if (!fuelRecord) {
      return res.status(404).json({ message: "Fuel record not found" });
    }
    res.json(fuelRecord);
  });

  app.post("/api/fuel", async (req, res) => {
    try {
      const data = insertFuelRecordSchema.parse(req.body);
      const fuelRecord = await storage.createFuelRecord(data);
      res.status(201).json(fuelRecord);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/fuel/:id", async (req, res) => {
    try {
      const data = updateFuelRecordSchema.parse(req.body);
      const fuelRecord = await storage.updateFuelRecord(req.params.id, data);
      if (!fuelRecord) {
        return res.status(404).json({ message: "Fuel record not found" });
      }
      res.json(fuelRecord);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/fuel/:id", async (req, res) => {
    const success = await storage.deleteFuelRecord(req.params.id);
    if (!success) {
      return res.status(404).json({ message: "Fuel record not found" });
    }
    res.status(204).send();
  });

  const httpServer = createServer(app);

  return httpServer;
}
