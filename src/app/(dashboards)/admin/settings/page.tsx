import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminSettingsPage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>System Configuration</CardTitle>
          <CardDescription>Manage application settings and integrations.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Settings form will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
