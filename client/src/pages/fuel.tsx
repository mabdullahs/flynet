import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Fuel, TrendingUp, DollarSign } from "lucide-react";
import type { FuelRecord, InsertFuelRecord, Vehicle } from "@shared/schema";
import { insertFuelRecordSchema } from "@shared/schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function FuelAnalytics() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const { data: fuelRecords = [], isLoading } = useQuery<FuelRecord[]>({
    queryKey: ["/api/fuel"],
  });

  const { data: vehicles = [] } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  const form = useForm<InsertFuelRecord>({
    resolver: zodResolver(insertFuelRecordSchema),
    defaultValues: {
      vehicleId: "",
      date: new Date().toISOString().split('T')[0],
      amount: "",
      cost: "",
      mileage: 0,
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: InsertFuelRecord) => apiRequest("POST", "/api/fuel", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/fuel"] });
      setOpen(false);
      form.reset();
      toast({
        title: "Success",
        description: "Fuel record added successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add fuel record",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertFuelRecord) => {
    createMutation.mutate(data);
  };

  const getVehicleName = (vehicleId: string) => {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    return vehicle ? `${vehicle.name} (${vehicle.licensePlate})` : "Unknown";
  };

  const sortedRecords = [...fuelRecords].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA;
  });

  const totalCost = fuelRecords.reduce((sum, r) => sum + parseFloat(r.cost || "0"), 0);
  const totalGallons = fuelRecords.reduce((sum, r) => sum + parseFloat(r.amount || "0"), 0);
  const avgCostPerGallon = totalGallons > 0 ? totalCost / totalGallons : 0;

  // Group by vehicle for analytics
  const vehicleStats = vehicles.map(vehicle => {
    const vehicleRecords = fuelRecords.filter(r => r.vehicleId === vehicle.id);
    const vehicleCost = vehicleRecords.reduce((sum, r) => sum + parseFloat(r.cost || "0"), 0);
    const vehicleGallons = vehicleRecords.reduce((sum, r) => sum + parseFloat(r.amount || "0"), 0);
    return {
      vehicle,
      recordCount: vehicleRecords.length,
      totalCost: vehicleCost,
      totalGallons: vehicleGallons,
    };
  }).filter(stat => stat.recordCount > 0);

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="h-9 w-48 bg-muted animate-pulse rounded mb-8"></div>
        <div className="h-64 bg-muted animate-pulse rounded"></div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Fuel Analytics</h1>
          <p className="text-muted-foreground mt-2">Track fuel consumption and costs</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-fuel" disabled={vehicles.length === 0}>
              <Plus className="w-4 h-4 mr-2" />
              Add Fuel Record
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add Fuel Record</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="vehicleId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Vehicle</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-fuel-vehicle">
                            <SelectValue placeholder="Select vehicle" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {vehicles.map((vehicle) => (
                            <SelectItem key={vehicle.id} value={vehicle.id}>
                              {vehicle.name} ({vehicle.licensePlate})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} data-testid="input-fuel-date" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="mileage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Current Mileage</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            {...field} 
                            onChange={(e) => field.onChange(parseInt(e.target.value))}
                            data-testid="input-fuel-mileage"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Fuel Amount (gallons)</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.01" placeholder="0.00" {...field} data-testid="input-fuel-amount" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="cost"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Total Cost ($)</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.01" placeholder="0.00" {...field} data-testid="input-fuel-cost" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createMutation.isPending} data-testid="button-submit-fuel">
                    {createMutation.isPending ? "Adding..." : "Add Record"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Fuel Cost</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-fuel-cost">${totalCost.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">{fuelRecords.length} records</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Fuel</CardTitle>
            <Fuel className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-gallons">{totalGallons.toFixed(2)} gal</div>
            <p className="text-xs text-muted-foreground mt-1">Across all vehicles</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Cost/Gallon</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-avg-cost">${avgCostPerGallon.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">Average rate</p>
          </CardContent>
        </Card>
      </div>

      {vehicleStats.length > 0 && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Fuel Costs by Vehicle</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {vehicleStats.map(stat => (
                <div key={stat.vehicle.id}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">{stat.vehicle.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {stat.totalGallons.toFixed(2)} gal • {stat.recordCount} records
                      </p>
                    </div>
                    <p className="text-lg font-bold">${stat.totalCost.toFixed(2)}</p>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${(stat.totalCost / totalCost) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {fuelRecords.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Fuel className="w-16 h-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No fuel records</h3>
            <p className="text-muted-foreground text-center mb-6">
              {vehicles.length === 0
                ? "Add vehicles to your fleet before tracking fuel"
                : "Start tracking fuel consumption and costs"}
            </p>
            {vehicles.length > 0 && (
              <Button onClick={() => setOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add First Record
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Recent Fuel Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sortedRecords.map((record) => {
                const date = new Date(record.date);
                const pricePerGallon = parseFloat(record.cost) / parseFloat(record.amount);

                return (
                  <div 
                    key={record.id} 
                    className="flex items-center justify-between p-4 rounded-md border hover-elevate"
                    data-testid={`card-fuel-${record.id}`}
                  >
                    <div className="flex-1">
                      <p className="font-medium">{getVehicleName(record.vehicleId)}</p>
                      <p className="text-sm text-muted-foreground">{date.toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">${parseFloat(record.cost).toFixed(2)}</p>
                      <p className="text-sm text-muted-foreground">
                        {parseFloat(record.amount).toFixed(2)} gal @ ${pricePerGallon.toFixed(2)}/gal
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
