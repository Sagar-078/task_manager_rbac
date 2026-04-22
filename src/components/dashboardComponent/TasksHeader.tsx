import Button from "@/components/ui/Button";

export default function TasksHeader({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-5 mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">
          My Tasks
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Manage and track your daily work efficiently
        </p>
      </div>

      <Button
        onClick={onCreate}
        className="w-auto! px-5 py-2 text-sm font-medium shadow-md hover:shadow-lg transition"
      >
        + Create Task
      </Button>
    </div>
  );
}