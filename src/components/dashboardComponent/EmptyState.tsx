import Button from "@/components/ui/Button";

export default function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-12 text-center flex flex-col items-center">
      
      <div className="w-16 h-16 flex items-center justify-center rounded-full bg-indigo-100 mb-4">
        <span className="text-2xl">📝</span>
      </div>

      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        No tasks yet
      </h3>

      <p className="text-gray-500 mb-6 max-w-sm">
        You haven’t created any tasks yet. Start by adding your first task.
      </p>

      <Button
        onClick={onCreate}
        className="w-auto! px-6 py-2 shadow-md hover:shadow-lg transition"
      >
        + Create Your First Task
      </Button>
    </div>
  );
}