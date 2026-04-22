"use client";

import TaskCard from "@/components/tasks/TaskCard";
import { Task } from "@/lib/api";

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  isAdmin?: boolean;
  emptyMessage?: string;
}

export default function TaskList({
  tasks,
  onEdit,
  onDelete,
  isAdmin,
  emptyMessage = "No tasks found",
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-12 text-center">
        <p className="text-gray-500 text-lg">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          isAdmin={isAdmin}
        />
      ))}
    </div>
  );
}
