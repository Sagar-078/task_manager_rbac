import TaskList from "@/components/tasks/TaskList";
import { Task } from "@/lib/api";

interface Props {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function AdminDashboard({
  tasks,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div>
      
      <div className="bg-white rounded-xl shadow-sm border p-5 mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            All Tasks
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage all users' tasks across the platform
          </p>
        </div>

        <div className="text-sm text-gray-600 bg-gray-100 px-4 py-2 rounded-lg">
          Total: <span className="font-semibold">{tasks.length}</span>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border p-12 text-center flex flex-col items-center">
          
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-red-100 mb-4">
            <span className="text-2xl">📂</span>
          </div>

          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            No tasks found
          </h3>

          <p className="text-gray-500 max-w-sm">
            There are no tasks created by users yet.
          </p>
        </div>
      ) : (
        <TaskList
          tasks={tasks}
          onEdit={onEdit}
          onDelete={onDelete}
          isAdmin={true}
        />
      )}
    </div>
  );
}