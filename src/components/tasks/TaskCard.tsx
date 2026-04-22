"use client";

import Button from "@/components/ui/Button";
import { Task } from "@/lib/api";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  isAdmin?: boolean;
}

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  isAdmin,
}: TaskCardProps) {
  const isCompleted = task.status === "completed";

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 p-5 border border-gray-100">

      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900">
          {task.title}
        </h3>

        <span
          className={`text-xs px-2 py-1 rounded-full font-medium ${
            isCompleted
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {task.status}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {task.description || "No description"}
      </p>

      {isAdmin && typeof task.user !== "string" && (
        <div className="text-xs text-gray-500 mb-3 border-t pt-2">
          <p>By: {task.user.name}</p>
        </div>
      )}

      <div className="flex justify-between items-center mt-4">
        <span className="text-xs text-gray-400">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>

        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() => onEdit(task)}
            className="w-auto! px-3! py-1! text-xs"
          >
            Edit
          </Button>

          <Button
            variant="danger"
            onClick={() => onDelete(task._id)}
            className="w-auto! px-3! py-1! text-xs"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}