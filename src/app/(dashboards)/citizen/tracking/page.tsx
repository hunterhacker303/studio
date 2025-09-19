'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Check, History } from "lucide-react";
import { MapComponent } from "@/components/map";
import { useMemo } from "react";

const pickupHistory = [
  { date: "2024-07-29", status: "Collected" },
  { date: "2024-07-28", status: "Collected" },
  { date: "2024-07-27", status: "Collected" },
]

// Simulate getting the worker's live location. In a real app, this would come from a server.
const useWorkerLocation = () => {
    return useMemo(() => ({
        lat: 40.725, // Simulated worker latitude
        lng: -74.000 // Simulated worker longitude
    }), []);
};


export default function TrackingPage() {
  const workerLocation = useWorkerLocation();

  return (
    <>
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <h1 className="text-3xl font-bold">Track Waste Pickup</h1>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Truck /> Real-Time Truck Location</CardTitle>
            <CardDescription>Your assigned truck is on its way. ETA: 12 minutes.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
              <MapComponent center={workerLocation} truckPosition={workerLocation} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1 space-y-6">
         <h1 className="text-3xl font-bold hidden lg:block">&nbsp;</h1>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><History /> Pickup History</CardTitle>
            <CardDescription>Last 7 collection days.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {pickupHistory.map(item => (
                 <li key={item.date} className="flex items-center">
                    <div className="bg-green-100 dark:bg-green-900/50 p-2 rounded-full mr-4">
                      <Check className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="font-medium">{item.date}</p>
                      <p className="text-sm text-muted-foreground">{item.status}</p>
                    </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
    </>
  );
}
