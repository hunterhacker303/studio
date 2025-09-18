import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Flag, Map, Award } from "lucide-react";
import Link from "next/link";

export default function CitizenDashboard() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold">Citizen Dashboard</h1>
      <Card className="bg-primary text-primary-foreground">
        <CardHeader>
          <CardTitle>Today’s Waste Pickup</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          <CheckCircle2 className="h-12 w-12 text-green-400" />
          <div>
            <p className="text-2xl font-bold">Collected</p>
            <p className="text-primary-foreground/80">Your waste for today has been collected. Thank you!</p>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid md:grid-cols-3 gap-4">
        <Button asChild variant="outline" className="h-24 text-lg flex-col gap-2">
            <Link href="/citizen/report">
                <Flag className="h-8 w-8" />
                Report Waste
            </Link>
        </Button>
        <Button asChild variant="outline" className="h-24 text-lg flex-col gap-2">
            <Link href="/citizen/tracking">
                <Map className="h-8 w-8" />
                Track Pickup
            </Link>
        </Button>
        <Button asChild variant="outline" className="h-24 text-lg flex-col gap-2">
            <Link href="/citizen/rewards">
                <Award className="h-8 w-8" />
                My Rewards
            </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Waste Segregation Tips</CardTitle>
          <CardDescription>Proper segregation helps in recycling and earns you reward points!</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-blue-100 dark:bg-blue-900/50">
            <h3 className="font-bold text-blue-800 dark:text-blue-300">Dry Waste</h3>
            <p className="text-sm text-blue-700 dark:text-blue-400">Paper, plastics, glass, metal, etc.</p>
          </div>
          <div className="p-4 rounded-lg bg-green-100 dark:bg-green-900/50">
            <h3 className="font-bold text-green-800 dark:text-green-300">Wet Waste</h3>
            <p className="text-sm text-green-700 dark:text-green-400">Kitchen waste, food scraps, peels, etc.</p>
          </div>
          <div className="p-4 rounded-lg bg-red-100 dark:bg-red-900/50">
            <h3 className="font-bold text-red-800 dark:text-red-300">Hazardous</h3>
            <p className="text-sm text-red-700 dark:text-red-400">Batteries, paint, bulbs, expired medicine.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
