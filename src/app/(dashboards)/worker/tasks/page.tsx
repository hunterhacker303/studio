'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { dummyTasks } from "@/lib/dummy-data";
import { useState, useTransition } from 'react';
import type { Task } from '@/lib/types';
import { completeTask } from './actions';
import { useToast } from "@/hooks/use-toast";


export default function WorkerTasksPage() {
  const [tasks, setTasks] = useState<Task[]>(dummyTasks);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleCompleteTask = (taskId: string) => {
    startTransition(async () => {
      const result = await completeTask(taskId);
      if (result.success) {
        setTasks(prevTasks =>
          prevTasks.map(task =>
            task.id === taskId ? { ...task, status: 'Completed' } : task
          )
        );
        toast({
            title: "Task Updated",
            description: result.message,
        });
      } else {
        toast({
            variant: "destructive",
            title: "Update Failed",
            description: result.message,
        });
      }
    });
  };

  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold">My Tasks</h1>
      <Card>
        <CardHeader>
          <CardTitle>Assigned Tasks for Today</CardTitle>
          <CardDescription>Complete each task and update its status.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Task Type</TableHead>
                <TableHead>Location/Route</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.map(task => (
                <TableRow key={task.id}>
                  <TableCell>
                    <Badge variant={task.type === 'Waste Collection' ? 'default' : 'secondary'}>{task.type}</Badge>
                  </TableCell>
                  <TableCell>{task.location}</TableCell>
                  <TableCell>
                     <Badge variant={task.status === 'Completed' ? 'outline' : 'default'}>{task.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {task.status === 'Assigned' && (
                       <Button size="sm" onClick={() => handleCompleteTask(task.id)} disabled={isPending}>
                         {isPending ? 'Updating...' : 'Mark as Complete'}
                       </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
