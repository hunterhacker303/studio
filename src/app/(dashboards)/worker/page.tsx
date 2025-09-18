import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardList, Map, Navigation, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function WorkerDashboard() {
  return (
    <div className="grid gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Worker Dashboard</h1>
        <Button>
            <Navigation className="mr-2 h-4 w-4" /> Start Route
        </Button>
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
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">Map with route will be displayed here.</p>
          </div>
        </CardContent>
      </Card>
      <div className="text-center">
          <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/worker/tasks">View All Tasks</Link>
          </Button>
      </div>
    </div>
  );
}
