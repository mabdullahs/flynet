import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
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
import { Plus, Route, MapPin, User } from "lucide-react";
import type { Trip, InsertTrip, Vehicle, Driver } from "@shared/schema";
import { insertTripSchema } from "@shared/schema";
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

export default function Trips() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const { data: trips = [], isLoading } = useQuery<Trip[]>({
    queryKey: ["/api/trips"],
  });

  const { data: vehicles = [] } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  const { data: drivers = [] } = useQuery<Driver[]>({
    queryKey: ["/api/drivers"],
  });

  const form = useForm<InsertTrip>({
    resolver: zodResolver(insertTripSchema),
    defaultValues: {
      vehicleId: "",
      driverId: "",
      startDate: new Date().toISOString().split('T')[0],
      startMileage: 0,
      route: "",
      purpose: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: InsertTrip) => apiRequest("POST", "/api/trips", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/trips"] });
      setOpen(false);
      form.reset();
      toast({
        title: "Success",
        description: "Trip logged successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to log trip",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertTrip) => {
    createMutation.mutate(data);
  };

  const getVehicleName = (vehicleId: string) => {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    return vehicle ? `${vehicle.name} (${vehicle.licensePlate})` : "Unknown";
  };

  const getDriverName = (driverId: string) => {
    const driver = drivers.find(d => d.id === driverId);
    return driver ? driver.name : "Unknown";
  };

  const sortedTrips = [...trips].sort((a, b) => {
    const dateA = new Date(a.startDate).getTime();
    const dateB = new Date(b.startDate).getTime();
    return dateB - dateA;
  });

  const canAddTrip = vehicles.length > 0 && drivers.length > 0;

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
          <h1 className="text-4xl font-bold text-foreground">Trips</h1>
          <p className="text-muted-foreground mt-2">Log and track vehicle trips</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-log-trip" disabled={!canAddTrip}>
              <Plus className="w-4 h-4 mr-2" />
              Log Trip
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Log New Trip</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="vehicleId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Vehicle</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-trip-vehicle">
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

                  <FormField
                    control={form.control}
                    name="driverId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Driver</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-trip-driver">
                              <SelectValue placeholder="Select driver" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {drivers.map((driver) => (
                              <SelectItem key={driver.id} value={driver.id}>
                                {driver.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="startDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Start Date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} data-testid="input-start-date" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="startMileage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Start Mileage</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            {...field} 
                            onChange={(e) => field.onChange(parseInt(e.target.value))}
                            data-testid="input-start-mileage"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="route"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Route</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., New York to Boston" {...field} data-testid="input-route" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="purpose"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Purpose</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Describe the purpose of this trip..." 
                          {...field}
                          data-testid="input-purpose"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createMutation.isPending} data-testid="button-submit-trip">
                    {createMutation.isPending ? "Logging..." : "Log Trip"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {trips.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Route className="w-16 h-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No trips logged</h3>
            <p className="text-muted-foreground text-center mb-6">
              {!canAddTrip
                ? "Add vehicles and drivers before logging trips"
                : "Start tracking your fleet's trips and routes"}
            </p>
            {canAddTrip && (
              <Button onClick={() => setOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Log Your First Trip
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {sortedTrips.map((trip) => {
            const startDate = new Date(trip.startDate);
            const endDate = trip.endDate ? new Date(trip.endDate) : null;
            const isActive = !trip.endDate;
            const distance = trip.endMileage ? trip.endMileage - trip.startMileage : null;

            return (
              <Card key={trip.id} className="hover-elevate" data-testid={`card-trip-${trip.id}`}>
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-lg font-semibold">{trip.route}</CardTitle>
                      {isActive && (
                        <Badge variant="outline" className="bg-vehicle-inuse/10 text-vehicle-inuse border-vehicle-inuse/20">
                          Active
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{trip.purpose}</p>
                  </div>
                  {distance !== null && (
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Distance</p>
                      <p className="text-lg font-bold">{distance.toLocaleString()} mi</p>
                    </div>
                  )}
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Route className="w-4 h-4 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Vehicle</p>
                      </div>
                      <p className="font-medium">{getVehicleName(trip.vehicleId)}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Driver</p>
                      </div>
                      <p className="font-medium">{getDriverName(trip.driverId)}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-3 border-t">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Start</p>
                      <p className="font-medium">{startDate.toLocaleDateString()}</p>
                      <p className="text-sm text-muted-foreground">{trip.startMileage.toLocaleString()} mi</p>
                    </div>
                    {endDate && trip.endMileage && (
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">End</p>
                        <p className="font-medium">{endDate.toLocaleDateString()}</p>
                        <p className="text-sm text-muted-foreground">{trip.endMileage.toLocaleString()} mi</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
