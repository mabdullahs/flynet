import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Users, Wrench, DollarSign, TrendingUp, TrendingDown } from "lucide-react";
import type { Vehicle, Driver, Maintenance, FuelRecord } from "@shared/schema";

export default function Dashboard() {
  const { data: vehicles = [], isLoading: vehiclesLoading } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  const { data: drivers = [], isLoading: driversLoading } = useQuery<Driver[]>({
    queryKey: ["/api/drivers"],
  });

  const { data: maintenance = [], isLoading: maintenanceLoading } = useQuery<Maintenance[]>({
    queryKey: ["/api/maintenance"],
  });

  const { data: fuelRecords = [], isLoading: fuelLoading } = useQuery<FuelRecord[]>({
    queryKey: ["/api/fuel"],
  });

  const isLoading = vehiclesLoading || driversLoading || maintenanceLoading || fuelLoading;

  const activeVehicles = vehicles.filter(v => v.status === "in-use").length;
  const availableDrivers = drivers.filter(d => d.status === "available").length;
  const upcomingMaintenance = maintenance.filter(m => m.status === "scheduled").length;
  const totalFuelCost = fuelRecords.reduce((sum, r) => sum + parseFloat(r.cost || "0"), 0);

  const statusBreakdown = {
    available: vehicles.filter(v => v.status === "available").length,
    inuse: vehicles.filter(v => v.status === "in-use").length,
    maintenance: vehicles.filter(v => v.status === "maintenance").length,
    outofservice: vehicles.filter(v => v.status === "out-of-service").length,
  };

  const totalVehicles = vehicles.length || 1;

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="mb-8">
          <div className="h-9 w-48 bg-muted animate-pulse rounded"></div>
          <div className="h-5 w-96 bg-muted animate-pulse rounded mt-2"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="h-4 w-24 bg-muted animate-pulse rounded"></div>
                <div className="h-4 w-4 bg-muted animate-pulse rounded"></div>
              </CardHeader>
              <CardContent>
                <div className="h-8 w-16 bg-muted animate-pulse rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground" data-testid="text-dashboard-title">Fleet Overview</h1>
        <p className="text-muted-foreground mt-2">Monitor your fleet performance and key metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Vehicles</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-vehicles">{vehicles.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {activeVehicles} currently active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Available Drivers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-available-drivers">{availableDrivers}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {drivers.length} total drivers
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Upcoming Maintenance</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-upcoming-maintenance">{upcomingMaintenance}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Scheduled services
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Fuel Costs (Total)</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-fuel-costs">${totalFuelCost.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {fuelRecords.length} fuel records
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Vehicle Status Distribution</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-vehicle-available"></div>
                    <span className="text-sm font-medium">Available</span>
                  </div>
                  <span className="text-sm font-bold" data-testid="text-status-available">{statusBreakdown.available}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-vehicle-available h-2 rounded-full transition-all"
                    style={{ width: `${(statusBreakdown.available / totalVehicles) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-vehicle-inuse"></div>
                    <span className="text-sm font-medium">In Use</span>
                  </div>
                  <span className="text-sm font-bold" data-testid="text-status-inuse">{statusBreakdown.inuse}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-vehicle-inuse h-2 rounded-full transition-all"
                    style={{ width: `${(statusBreakdown.inuse / totalVehicles) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-vehicle-maintenance"></div>
                    <span className="text-sm font-medium">Maintenance</span>
                  </div>
                  <span className="text-sm font-bold" data-testid="text-status-maintenance">{statusBreakdown.maintenance}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-vehicle-maintenance h-2 rounded-full transition-all"
                    style={{ width: `${(statusBreakdown.maintenance / totalVehicles) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-vehicle-outofservice"></div>
                    <span className="text-sm font-medium">Out of Service</span>
                  </div>
                  <span className="text-sm font-bold" data-testid="text-status-outofservice">{statusBreakdown.outofservice}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-vehicle-outofservice h-2 rounded-full transition-all"
                    style={{ width: `${(statusBreakdown.outofservice / totalVehicles) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {vehicles.length === 0 && drivers.length === 0 ? (
              <div className="text-center py-8">
                <Truck className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Get started by adding vehicles and drivers to your fleet</p>
              </div>
            ) : (
              <div className="space-y-2">
                <a 
                  href="/vehicles" 
                  className="flex items-center justify-between p-4 rounded-md border border-border hover-elevate active-elevate-2 transition-colors"
                  data-testid="link-add-vehicle"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                      <Truck className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Manage Vehicles</p>
                      <p className="text-xs text-muted-foreground">Add or edit vehicle information</p>
                    </div>
                  </div>
                </a>

                <a 
                  href="/trips" 
                  className="flex items-center justify-between p-4 rounded-md border border-border hover-elevate active-elevate-2 transition-colors"
                  data-testid="link-log-trip"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Log Trip</p>
                      <p className="text-xs text-muted-foreground">Record a new trip</p>
                    </div>
                  </div>
                </a>

                <a 
                  href="/maintenance" 
                  className="flex items-center justify-between p-4 rounded-md border border-border hover-elevate active-elevate-2 transition-colors"
                  data-testid="link-schedule-maintenance"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Schedule Maintenance</p>
                      <p className="text-xs text-muted-foreground">Plan vehicle servicing</p>
                    </div>
                  </div>
                </a>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
