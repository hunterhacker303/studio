'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardList, Map, Navigation, CheckCircle, LocateFixed } from "lucide-react";
import Link from "next/link";
import { useState } from 'react';
import { useToast } from "@/hooks/use-toast";
import { MapComponent } from "@/components/map";

export default function WorkerDashboard() {
  const [isSharing, setIsSharing] = useState(false);
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [isRouteStarted, setIsRouteStarted] = useState(false);
  const { toast } = useToast();

  const handleShareLocation = () => {
    if (!navigator.geolocation) {
      toast({
        variant: "destructive",
        title: "Geolocation Not Supported",
        description: "Your browser does not support location sharing.",
      });
      return;
    }

    if (isSharing) {
      // Logic to stop sharing would go here (e.g., clear interval)
      setIsSharing(false);
      toast({
        title: "Location Sharing Stopped",
      });
    } else {
      setIsSharing(true);
      toast({
        title: "Location Sharing Started",
        description: "Your location is now visible to citizens on your route.",
      });
      // In a real app, you'd start sending location updates to the server.
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ lat: latitude, lng: longitude });
        console.log("Worker location:", { latitude, longitude });
      }, () => {
        toast({
            variant: "destructive",
            title: "Could not get location",
            description: "Please ensure location permissions are enabled.",
        });
        setIsSharing(false);
      });
    }
  };

  const handleStartRoute = () => {
    setIsRouteStarted(true);
    toast({
        title: "Route Started",
        description: "Your route is now active.",
    });
  };

  return (
    <>
    <div className="grid gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Worker Dashboard</h1>
        <div className="flex gap-2">
            <Button onClick={handleShareLocation} variant={isSharing ? "secondary" : "default"}>
                <LocateFixed className="mr-2 h-4 w-4" />
                {isSharing ? 'Stop Sharing' : 'Share Location'}
            </Button>
            <Button onClick={handleStartRoute}>
                <Navigation className="mr-2 h-4 w-4" /> Start Route
            </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
          <Card>
              <CardHeader className="flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Tasks for Today</CardTitle>
                  <ClipboardList className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">5 Routes, 2 Complaint Resolutions</div>
                  <p className="text-xs text-muted-foreground">1 pending issue reported</p>
              </CardContent>
          </Card>
           <Card>
              <CardHeader className="flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Route Progress</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">45% Complete</div>
                  <p className="text-xs text-muted-foreground">3/5 routes finished</p>
              </CardContent>
          </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Map /> Today's Route</CardTitle>
          <CardDescription>Turn-by-turn navigation for your assigned collection route.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center overflow-hidden">
            {isRouteStarted ? (
              <MapComponent center={location || undefined} truckPosition={location || undefined} />
            ) : (
              <p className="text-muted-foreground">Click "Start Route" to view the map.</p>
            )}
          </div>
        </CardContent>
      </Card>
      <div className="text-center">
          <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/worker/tasks">View All Tasks</Link>
          </Button>
      </div>
    </div>
    </>
  );
}
