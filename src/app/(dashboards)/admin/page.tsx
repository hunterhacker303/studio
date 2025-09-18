import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart2, Trash2, Truck, Activity } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="grid gap-6">
       <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Complaints</CardTitle>
            <Trash2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 from yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trucks on Route</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8 / 10</div>
            <p className="text-xs text-muted-foreground">2 trucks are idle</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Waste Collected (Today)</CardTitle>
            <BarChart2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">14.2 tons</div>
            <p className="text-xs text-muted-foreground">Up 5.1% from last week</p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity />
            Recent Activity
          </CardTitle>
          <CardDescription>Live feed of system events and actions.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
                <div className="bg-muted p-2 rounded-full"><Trash2 className="size-4" /></div>
                <div>
                    <p className="font-medium">New complaint <span className="text-primary font-semibold">#C004</span> reported.</p>
                    <p className="text-sm text-muted-foreground">2 minutes ago</p>
                </div>
            </div>
             <div className="flex items-start gap-4">
                <div className="bg-muted p-2 rounded-full"><Truck className="size-4" /></div>
                <div>
                    <p className="font-medium">Worker <span className="text-primary font-semibold">W02</span> completed route.</p>
                    <p className="text-sm text-muted-foreground">15 minutes ago</p>
                </div>
            </div>
             <div className="flex items-start gap-4">
                <div className="bg-muted p-2 rounded-full"><BarChart2 className="size-4" /></div>
                <div>
                    <p className="font-medium">Daily analytics report generated.</p>
                    <p className="text-sm text-muted-foreground">1 hour ago</p>
                </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
