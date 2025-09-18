'use client';

import { useState, useTransition, useEffect } from 'react';
import { useFormState } from 'react-dom';
import { getPrioritizedComplaints } from './actions';
import type { Complaint } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { Bot, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const initialState = {
  message: '',
  data: [],
};

const priorityVariant: { [key: number]: 'destructive' | 'secondary' | 'default' } = {
  1: 'destructive',
  2: 'destructive',
  3: 'secondary',
  4: 'default',
  5: 'default',
};

const priorityLabel: { [key: number]: string } = {
    1: 'Critical',
    2: 'High',
    3: 'Medium',
    4: 'Low',
    5: 'Lowest',
};

export function ComplaintsClient({ initialComplaints }: { initialComplaints: Complaint[] }) {
  const [complaints, setComplaints] = useState<Complaint[]>(initialComplaints);
  const [isPending, startTransition] = useTransition();

  const [state, formAction] = useFormState(getPrioritizedComplaints, {
    ...initialState,
    data: initialComplaints,
  });

  useEffect(() => {
    if (state.data && state.data.length > 0) {
      const sorted = [...state.data].sort((a, b) => (a.priority || 6) - (b.priority || 6));
      setComplaints(sorted);
    }
  }, [state.data]);

  const handleFormAction = (formData: FormData) => {
    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6 h-full">
      <div className="lg:col-span-2">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Active Complaints</CardTitle>
            <CardDescription>Review and prioritize citizen-reported waste issues.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Image</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead className="hidden md:table-cell">Description</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-center">AI Priority</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {complaints.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell>
                      <Image
                        src={c.imageURL}
                        alt={c.description}
                        width={80}
                        height={60}
                        className="rounded-md object-cover"
                        data-ai-hint="garbage overflowing"
                      />
                    </TableCell>
                    <TableCell className="font-medium">{c.location}</TableCell>
                    <TableCell className="hidden md:table-cell max-w-xs truncate text-muted-foreground">{c.description}</TableCell>
                    <TableCell>
                      <Badge variant={c.status === 'In-progress' ? 'secondary' : 'default'}>{c.status}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      {c.priority ? (
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Badge variant={priorityVariant[c.priority]} className="cursor-help text-xs sm:text-sm">
                                        {priorityLabel[c.priority]}
                                    </Badge>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p className="font-bold mb-1">Reason:</p>
                                    <p className="max-w-xs">{c.reason}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1">
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bot /> AI Prioritization Tool</CardTitle>
            <CardDescription>Use AI to analyze all active complaints and suggest priorities based on available resources.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={handleFormAction} className="space-y-4">
              <input type="hidden" name="complaints" value={JSON.stringify(initialComplaints)} />
              <div className="space-y-2">
                <Label htmlFor="availableWorkers">Available Workers</Label>
                <Input id="availableWorkers" name="availableWorkers" type="number" defaultValue="5" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="area">Area/Region</Label>
                <Input id="area" name="area" defaultValue="Downtown" required />
              </div>
              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? 'Prioritizing...' : 'Run AI Prioritization'}
              </Button>
              {state.message && !state.message.includes('complete') && (
                <p className="text-sm text-destructive flex items-center gap-2 mt-2"><AlertCircle size={16} /> {state.message}</p>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
