import TaskList from "@/components/tasks/TaskList";
import TasksHeader from "./TasksHeader";
import EmptyState from "./EmptyState";
import { Task } from "@/lib/api";

interface Props {
  tasks: Task[];
  onCreate: () => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function UserDashboard({
  tasks,
  onCreate,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div>
      <TasksHeader onCreate={onCreate} />

      {tasks.length === 0 ? (
        <EmptyState onCreate={onCreate} />
      ) : (
        <TaskList
          tasks={tasks}
          onEdit={onEdit}
          onDelete={onDelete}
          isAdmin={false}
        />
      )}
    </div>
  );
}