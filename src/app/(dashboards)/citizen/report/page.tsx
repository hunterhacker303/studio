'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, UploadCloud, AlertCircle } from "lucide-react";
import { useFormState } from 'react-dom';
import { useFormStatus } from 'react-dom';
import { submitReport } from './actions';
import { useToast } from "@/hooks/use-toast";
import { useEffect, useRef } from "react";

const initialState = {
  message: '',
  errors: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full sm:w-auto" disabled={pending}>
      {pending ? 'Submitting...' : 'Submit Report'}
    </Button>
  );
}

export default function ReportWastePage() {
  const [state, formAction] = useFormState(submitReport, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message.includes('Success')) {
      toast({
        title: "Report Submitted",
        description: state.message,
      });
      formRef.current?.reset();
    } else if (state.message && !state.message.includes('Success')) {
        toast({
            variant: "destructive",
            title: "Submission Failed",
            description: state.message,
        });
    }
  }, [state, toast]);


  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold">Report a Waste Issue</h1>
      <Card>
        <CardHeader>
          <CardTitle>New Waste Report</CardTitle>
          <CardDescription>Help us keep the city clean by reporting overflowing bins or illegal dumping.</CardDescription>
        </CardHeader>
        <CardContent>
          <form ref={formRef} action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="photo">Upload Photo</Label>
              <div className="flex items-center justify-center w-full">
                  <label htmlFor="photo" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                          <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                          <p className="text-xs text-muted-foreground">PNG or JPG</p>
                      </div>
                      <Input id="photo" name="photo" type="file" className="hidden" accept="image/png, image/jpeg"/>
                  </label>
              </div>
              {state.errors?.photo && <p className="text-sm text-destructive flex items-center gap-2 mt-1"><AlertCircle size={14} /> {state.errors.photo}</p>}
            </div>
             <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
               <div className="flex items-center gap-2 p-3 rounded-md border bg-muted">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <Input id="location" name="location" defaultValue="123 Green Ave, Clean City" className="bg-transparent border-none text-sm text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0" />
               </div>
               {state.errors?.location && <p className="text-sm text-destructive flex items-center gap-2 mt-1"><AlertCircle size={14} /> {state.errors.location}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea id="description" name="description" placeholder="e.g., The bin near the park entrance is overflowing." />
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
