import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, UploadCloud } from "lucide-react";

export default function ReportWastePage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold">Report a Waste Issue</h1>
      <Card>
        <CardHeader>
          <CardTitle>New Waste Report</CardTitle>
          <CardDescription>Help us keep the city clean by reporting overflowing bins or illegal dumping.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="space-y-2">
              <Label>Upload Photo</Label>
              <div className="flex items-center justify-center w-full">
                  <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                          <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                          <p className="text-xs text-muted-foreground">PNG, JPG, or GIF (MAX. 800x400px)</p>
                      </div>
                      <Input id="dropzone-file" type="file" className="hidden" />
                  </label>
              </div> 
            </div>
             <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
               <div className="flex items-center gap-2 p-3 rounded-md border bg-muted">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">123 Green Ave, Clean City (Location auto-detected)</span>
               </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea id="description" placeholder="e.g., The bin near the park entrance is overflowing." />
            </div>
            <Button type="submit" className="w-full sm:w-auto">Submit Report</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
