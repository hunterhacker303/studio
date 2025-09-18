'use server';

import { dummyTasks } from '@/lib/dummy-data';

export async function completeTask(taskId: string) {
  // In a real application, you would update this in your database.
  // For now, we'll find the task in our in-memory array and update it.
  const taskIndex = dummyTasks.findIndex(t => t.id === taskId);

  if (taskIndex === -1) {
    return { success: false, message: 'Task not found.' };
  }

  // Simulate database update
  dummyTasks[taskIndex].status = 'Completed';
  
  console.log(`Task ${taskId} marked as completed.`);

  // Simulate a delay
  await new Promise(resolve => setTimeout(resolve, 500));

  return { success: true, message: `Task ${taskId} has been marked as complete.` };
}
