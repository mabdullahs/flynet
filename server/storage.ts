import {
  type Vehicle,
  type InsertVehicle,
  type Driver,
  type InsertDriver,
  type Maintenance,
  type InsertMaintenance,
  type Trip,
  type InsertTrip,
  type FuelRecord,
  type InsertFuelRecord,
  vehicles,
  drivers,
  maintenanceRecords,
  trips,
  fuelRecords,
} from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Vehicles
  getVehicles(): Promise<Vehicle[]>;
  getVehicle(id: string): Promise<Vehicle | undefined>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  updateVehicle(id: string, vehicle: Partial<InsertVehicle>): Promise<Vehicle | undefined>;
  deleteVehicle(id: string): Promise<boolean>;

  // Drivers
  getDrivers(): Promise<Driver[]>;
  getDriver(id: string): Promise<Driver | undefined>;
  createDriver(driver: InsertDriver): Promise<Driver>;
  updateDriver(id: string, driver: Partial<InsertDriver>): Promise<Driver | undefined>;
  deleteDriver(id: string): Promise<boolean>;

  // Maintenance
  getMaintenanceRecords(): Promise<Maintenance[]>;
  getMaintenance(id: string): Promise<Maintenance | undefined>;
  createMaintenance(maintenance: InsertMaintenance): Promise<Maintenance>;
  updateMaintenance(id: string, maintenance: Partial<InsertMaintenance>): Promise<Maintenance | undefined>;
  deleteMaintenance(id: string): Promise<boolean>;

  // Trips
  getTrips(): Promise<Trip[]>;
  getTrip(id: string): Promise<Trip | undefined>;
  createTrip(trip: InsertTrip): Promise<Trip>;
  updateTrip(id: string, trip: Partial<InsertTrip>): Promise<Trip | undefined>;
  deleteTrip(id: string): Promise<boolean>;

  // Fuel Records
  getFuelRecords(): Promise<FuelRecord[]>;
  getFuelRecord(id: string): Promise<FuelRecord | undefined>;
  createFuelRecord(fuelRecord: InsertFuelRecord): Promise<FuelRecord>;
  updateFuelRecord(id: string, fuelRecord: Partial<InsertFuelRecord>): Promise<FuelRecord | undefined>;
  deleteFuelRecord(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private vehicles: Map<string, Vehicle>;
  private drivers: Map<string, Driver>;
  private maintenance: Map<string, Maintenance>;
  private trips: Map<string, Trip>;
  private fuelRecords: Map<string, FuelRecord>;

  constructor() {
    this.vehicles = new Map();
    this.drivers = new Map();
    this.maintenance = new Map();
    this.trips = new Map();
    this.fuelRecords = new Map();
  }

  // Vehicles
  async getVehicles(): Promise<Vehicle[]> {
    return Array.from(this.vehicles.values());
  }

  async getVehicle(id: string): Promise<Vehicle | undefined> {
    return this.vehicles.get(id);
  }

  async createVehicle(insertVehicle: InsertVehicle): Promise<Vehicle> {
    const id = randomUUID();
    const vehicle: Vehicle = { ...insertVehicle, id };
    this.vehicles.set(id, vehicle);
    return vehicle;
  }

  async updateVehicle(id: string, updates: Partial<InsertVehicle>): Promise<Vehicle | undefined> {
    const vehicle = this.vehicles.get(id);
    if (!vehicle) return undefined;
    const updated = { ...vehicle, ...updates };
    this.vehicles.set(id, updated);
    return updated;
  }

  async deleteVehicle(id: string): Promise<boolean> {
    return this.vehicles.delete(id);
  }

  // Drivers
  async getDrivers(): Promise<Driver[]> {
    return Array.from(this.drivers.values());
  }

  async getDriver(id: string): Promise<Driver | undefined> {
    return this.drivers.get(id);
  }

  async createDriver(insertDriver: InsertDriver): Promise<Driver> {
    const id = randomUUID();
    const driver: Driver = {
      ...insertDriver,
      id,
      licenseExpiry: new Date(insertDriver.licenseExpiry),
    };
    this.drivers.set(id, driver);
    return driver;
  }

  async updateDriver(id: string, updates: Partial<InsertDriver>): Promise<Driver | undefined> {
    const driver = this.drivers.get(id);
    if (!driver) return undefined;
    const updated = {
      ...driver,
      ...updates,
      licenseExpiry: updates.licenseExpiry ? new Date(updates.licenseExpiry) : driver.licenseExpiry,
    };
    this.drivers.set(id, updated);
    return updated;
  }

  async deleteDriver(id: string): Promise<boolean> {
    return this.drivers.delete(id);
  }

  // Maintenance
  async getMaintenanceRecords(): Promise<Maintenance[]> {
    return Array.from(this.maintenance.values());
  }

  async getMaintenance(id: string): Promise<Maintenance | undefined> {
    return this.maintenance.get(id);
  }

  async createMaintenance(insertMaintenance: InsertMaintenance): Promise<Maintenance> {
    const id = randomUUID();
    const maintenance: Maintenance = {
      ...insertMaintenance,
      id,
      scheduledDate: new Date(insertMaintenance.scheduledDate),
      completedDate: null,
      cost: insertMaintenance.cost || null,
    };
    this.maintenance.set(id, maintenance);
    return maintenance;
  }

  async updateMaintenance(
    id: string,
    updates: Partial<InsertMaintenance>
  ): Promise<Maintenance | undefined> {
    const maintenance = this.maintenance.get(id);
    if (!maintenance) return undefined;
    const updated = {
      ...maintenance,
      ...updates,
      scheduledDate: updates.scheduledDate
        ? new Date(updates.scheduledDate)
        : maintenance.scheduledDate,
    };
    this.maintenance.set(id, updated);
    return updated;
  }

  async deleteMaintenance(id: string): Promise<boolean> {
    return this.maintenance.delete(id);
  }

  // Trips
  async getTrips(): Promise<Trip[]> {
    return Array.from(this.trips.values());
  }

  async getTrip(id: string): Promise<Trip | undefined> {
    return this.trips.get(id);
  }

  async createTrip(insertTrip: InsertTrip): Promise<Trip> {
    const id = randomUUID();
    const trip: Trip = {
      ...insertTrip,
      id,
      startDate: new Date(insertTrip.startDate),
      endDate: null,
      endMileage: null,
    };
    this.trips.set(id, trip);
    return trip;
  }

  async updateTrip(id: string, updates: Partial<InsertTrip>): Promise<Trip | undefined> {
    const trip = this.trips.get(id);
    if (!trip) return undefined;
    const updated = {
      ...trip,
      ...updates,
      startDate: updates.startDate ? new Date(updates.startDate) : trip.startDate,
    };
    this.trips.set(id, updated);
    return updated;
  }

  async deleteTrip(id: string): Promise<boolean> {
    return this.trips.delete(id);
  }

  // Fuel Records
  async getFuelRecords(): Promise<FuelRecord[]> {
    return Array.from(this.fuelRecords.values());
  }

  async getFuelRecord(id: string): Promise<FuelRecord | undefined> {
    return this.fuelRecords.get(id);
  }

  async createFuelRecord(insertFuelRecord: InsertFuelRecord): Promise<FuelRecord> {
    const id = randomUUID();
    const fuelRecord: FuelRecord = {
      ...insertFuelRecord,
      id,
      date: new Date(insertFuelRecord.date),
    };
    this.fuelRecords.set(id, fuelRecord);
    return fuelRecord;
  }

  async updateFuelRecord(
    id: string,
    updates: Partial<InsertFuelRecord>
  ): Promise<FuelRecord | undefined> {
    const fuelRecord = this.fuelRecords.get(id);
    if (!fuelRecord) return undefined;
    const updated = {
      ...fuelRecord,
      ...updates,
      date: updates.date ? new Date(updates.date) : fuelRecord.date,
    };
    this.fuelRecords.set(id, updated);
    return updated;
  }

  async deleteFuelRecord(id: string): Promise<boolean> {
    return this.fuelRecords.delete(id);
  }
}

export class DbStorage implements IStorage {
  // Vehicles
  async getVehicles(): Promise<Vehicle[]> {
    return await db.select().from(vehicles);
  }

  async getVehicle(id: string): Promise<Vehicle | undefined> {
    const result = await db.select().from(vehicles).where(eq(vehicles.id, id));
    return result[0];
  }

  async createVehicle(insertVehicle: InsertVehicle): Promise<Vehicle> {
    const result = await db.insert(vehicles).values(insertVehicle).returning();
    return result[0];
  }

  async updateVehicle(id: string, updates: Partial<InsertVehicle>): Promise<Vehicle | undefined> {
    const result = await db
      .update(vehicles)
      .set(updates)
      .where(eq(vehicles.id, id))
      .returning();
    return result[0];
  }

  async deleteVehicle(id: string): Promise<boolean> {
    const result = await db.delete(vehicles).where(eq(vehicles.id, id)).returning();
    return result.length > 0;
  }

  // Drivers
  async getDrivers(): Promise<Driver[]> {
    return await db.select().from(drivers);
  }

  async getDriver(id: string): Promise<Driver | undefined> {
    const result = await db.select().from(drivers).where(eq(drivers.id, id));
    return result[0];
  }

  async createDriver(insertDriver: InsertDriver): Promise<Driver> {
    const result = await db
      .insert(drivers)
      .values({
        ...insertDriver,
        licenseExpiry: new Date(insertDriver.licenseExpiry),
      })
      .returning();
    return result[0];
  }

  async updateDriver(id: string, updates: Partial<InsertDriver>): Promise<Driver | undefined> {
    const updateData: any = { ...updates };
    if (updates.licenseExpiry) {
      updateData.licenseExpiry = new Date(updates.licenseExpiry);
    }
    const result = await db
      .update(drivers)
      .set(updateData)
      .where(eq(drivers.id, id))
      .returning();
    return result[0];
  }

  async deleteDriver(id: string): Promise<boolean> {
    const result = await db.delete(drivers).where(eq(drivers.id, id)).returning();
    return result.length > 0;
  }

  // Maintenance
  async getMaintenanceRecords(): Promise<Maintenance[]> {
    return await db.select().from(maintenanceRecords);
  }

  async getMaintenance(id: string): Promise<Maintenance | undefined> {
    const result = await db.select().from(maintenanceRecords).where(eq(maintenanceRecords.id, id));
    return result[0];
  }

  async createMaintenance(insertMaintenance: InsertMaintenance): Promise<Maintenance> {
    const result = await db
      .insert(maintenanceRecords)
      .values({
        ...insertMaintenance,
        scheduledDate: new Date(insertMaintenance.scheduledDate),
        completedDate: null,
        cost: insertMaintenance.cost || null,
      })
      .returning();
    return result[0];
  }

  async updateMaintenance(
    id: string,
    updates: Partial<InsertMaintenance>
  ): Promise<Maintenance | undefined> {
    const updateData: any = { ...updates };
    if (updates.scheduledDate) {
      updateData.scheduledDate = new Date(updates.scheduledDate);
    }
    const result = await db
      .update(maintenanceRecords)
      .set(updateData)
      .where(eq(maintenanceRecords.id, id))
      .returning();
    return result[0];
  }

  async deleteMaintenance(id: string): Promise<boolean> {
    const result = await db.delete(maintenanceRecords).where(eq(maintenanceRecords.id, id)).returning();
    return result.length > 0;
  }

  // Trips
  async getTrips(): Promise<Trip[]> {
    return await db.select().from(trips);
  }

  async getTrip(id: string): Promise<Trip | undefined> {
    const result = await db.select().from(trips).where(eq(trips.id, id));
    return result[0];
  }

  async createTrip(insertTrip: InsertTrip): Promise<Trip> {
    const result = await db
      .insert(trips)
      .values({
        ...insertTrip,
        startDate: new Date(insertTrip.startDate),
        endDate: null,
        endMileage: null,
      })
      .returning();
    return result[0];
  }

  async updateTrip(id: string, updates: Partial<InsertTrip>): Promise<Trip | undefined> {
    const updateData: any = { ...updates };
    if (updates.startDate) {
      updateData.startDate = new Date(updates.startDate);
    }
    const result = await db
      .update(trips)
      .set(updateData)
      .where(eq(trips.id, id))
      .returning();
    return result[0];
  }

  async deleteTrip(id: string): Promise<boolean> {
    const result = await db.delete(trips).where(eq(trips.id, id)).returning();
    return result.length > 0;
  }

  // Fuel Records
  async getFuelRecords(): Promise<FuelRecord[]> {
    return await db.select().from(fuelRecords);
  }

  async getFuelRecord(id: string): Promise<FuelRecord | undefined> {
    const result = await db.select().from(fuelRecords).where(eq(fuelRecords.id, id));
    return result[0];
  }

  async createFuelRecord(insertFuelRecord: InsertFuelRecord): Promise<FuelRecord> {
    const result = await db
      .insert(fuelRecords)
      .values({
        ...insertFuelRecord,
        date: new Date(insertFuelRecord.date),
      })
      .returning();
    return result[0];
  }

  async updateFuelRecord(
    id: string,
    updates: Partial<InsertFuelRecord>
  ): Promise<FuelRecord | undefined> {
    const updateData: any = { ...updates };
    if (updates.date) {
      updateData.date = new Date(updates.date);
    }
    const result = await db
      .update(fuelRecords)
      .set(updateData)
      .where(eq(fuelRecords.id, id))
      .returning();
    return result[0];
  }

  async deleteFuelRecord(id: string): Promise<boolean> {
    const result = await db.delete(fuelRecords).where(eq(fuelRecords.id, id)).returning();
    return result.length > 0;
  }
}

// Use DbStorage for persistent database storage
export const storage = new DbStorage();
