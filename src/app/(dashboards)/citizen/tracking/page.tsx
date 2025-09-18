import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Map, Check, History } from "lucide-react";
import Image from "next/image";

const pickupHistory = [
  { date: "2024-07-29", status: "Collected" },
  { date: "2024-07-28", status: "Collected" },
  { date: "2024-07-27", status: "Collected" },
]

export default function TrackingPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <h1 className="text-3xl font-bold">Track Waste Pickup</h1>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Truck /> Real-Time Truck Location</CardTitle>
            <CardDescription>Your assigned truck is on its way. ETA: 15 minutes.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                <Image 
                  src="https://picsum.photos/seed/map/1200/800"
                  alt="Map showing truck location"
                  layout="fill"
                  objectFit="cover"
                  data-ai-hint="map city"
                />
                 <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <p className="text-white bg-black/50 p-4 rounded-lg">Map placeholder</p>
                </div>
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
  );
}
