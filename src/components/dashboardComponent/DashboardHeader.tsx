import Button from "@/components/ui/Button";
import { User } from "@/lib/api";

interface Props {
  user: User;
  isAdmin: boolean;
  onCreate: () => void;
  onLogout: () => void;
}

export default function DashboardHeader({
  user,
  isAdmin,
  onCreate,
  onLogout,
}: Props) {
  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            Task Manager
          </h1>
          <p className="text-xs text-gray-500">
            {user.name} • {user.role}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {!isAdmin && (
            <Button onClick={onCreate} className="w-auto!">
              + New Task
            </Button>
          )}

          <Button variant="danger" onClick={onLogout} className="w-auto!">
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}