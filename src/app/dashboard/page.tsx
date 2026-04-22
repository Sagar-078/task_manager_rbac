"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  Task,
  User,
} from "@/lib/api";
import { getToken, getUser, logout, isAuthenticated } from "@/lib/auth";

import TaskModal from "@/components/TaskModal";
import Alert from "@/components/ui/Alert";

import DashboardHeader from "@/components/dashboardComponent/DashboardHeader";
import DashboardContainer from "@/components/dashboardComponent/DashboardContainer";
import UserDashboard from "@/components/dashboardComponent/UserDashboard";
import AdminDashboard from "@/components/dashboardComponent/AdminDashboard";

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/auth");
      return;
    }

    const currentUser = getUser();
    setUser(currentUser);
    loadTasks();
  }, [router]);

  const loadTasks = async () => {
    setLoading(true);
    const token = getToken();

    if (token) {
      const { data } = await getTasks(token);

      if (data.tasks) {
        setTasks(data.tasks);
      }
    }

    setLoading(false);
  };

  const handleCreateTask = async (
    title: string,
    description: string,
    status: string
  ) => {
    setSubmitting(true);
    const token = getToken();

    if (token) {
      const { status: statusCode, data } = await createTask(
        token,
        title,
        description
      );

      if (statusCode === 201) {
        setSuccess("Task created successfully!");
        setTimeout(() => setSuccess(""), 3000);
        await loadTasks();
      } else {
        setError(data.message || "Failed to create task");
        setTimeout(() => setError(""), 3000);
      }
    }

    setSubmitting(false);
  };

  const handleUpdateTask = async (
    title: string,
    description: string,
    status: string
  ) => {
    if (!selectedTask) return;

    setSubmitting(true);
    const token = getToken();

    if (token) {
      const { status: statusCode, data } = await updateTask(
        token,
        selectedTask._id,
        title,
        description,
        status
      );

      if (statusCode === 200) {
        setSuccess("Task updated successfully!");
        setTimeout(() => setSuccess(""), 3000);
        await loadTasks();
        setSelectedTask(null);
      } else {
        setError(data.message || "Failed to update task");
        setTimeout(() => setError(""), 3000);
      }
    }

    setSubmitting(false);
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    setSubmitting(true);
    const token = getToken();

    if (token) {
      const { status: statusCode, data } = await deleteTask(token, taskId);

      if (statusCode === 200) {
        setSuccess("Task deleted successfully!");
        setTimeout(() => setSuccess(""), 3000);
        await loadTasks();
      } else {
        setError(data.message || "Failed to delete task");
        setTimeout(() => setError(""), 3000);
      }
    }

    setSubmitting(false);
  };

  const handleLogout = () => {
    logout();
    router.push("/auth");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const userTasks = tasks.filter(
    (task) =>
      (typeof task.user === "string" ? task.user : task.user._id) === user.id
  );

  const isAdmin = user.role === "admin";

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
     
      <DashboardHeader
        user={user}
        isAdmin={isAdmin}
        onCreate={() => {
          setSelectedTask(null);
          setModalOpen(true);
        }}
        onLogout={handleLogout}
      />

     
      <DashboardContainer>
        {error && <Alert type="error" message={error} />}
        {success && <Alert type="success" message={success} />}

        {isAdmin ? (
          <AdminDashboard
            tasks={tasks}
            onEdit={(task) => {
              setSelectedTask(task);
              setModalOpen(true);
            }}
            onDelete={handleDeleteTask}
          />
        ) : (
          <UserDashboard
            tasks={userTasks}
            onCreate={() => {
              setSelectedTask(null);
              setModalOpen(true);
            }}
            onEdit={(task) => {
              setSelectedTask(task);
              setModalOpen(true);
            }}
            onDelete={handleDeleteTask}
          />
        )}
      </DashboardContainer>

      
      <TaskModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedTask(null);
        }}
        onSubmit={selectedTask ? handleUpdateTask : handleCreateTask}
        task={selectedTask || undefined}
        loading={submitting}
      />
    </div>
  );
}