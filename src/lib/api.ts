const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  status: "pending" | "completed";
  user: {
    _id: string;
    name: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  message: string;
}

export async function register(name: string, email: string, password: string, adminKey?: string) {
  try {
    const body: any = { 
      name, 
      email, 
      password
    };
    
    if (adminKey) {
      body.role = "admin";
      body.adminKey = adminKey;
    }

    const res = await fetch(`${API_BASE}/api/v1/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    return { status: res.status, data };
  } catch (error: any) {
    return { status: 500, data: { error: error.message } };
  }
}

export async function login(email: string, password: string) {
  try {
    const res = await fetch(`${API_BASE}/api/v1/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    return { status: res.status, data };
  } catch (error: any) {
    return { status: 500, data: { error: error.message } };
  }
}

export async function getTasks(token: string) {
  try {
    const res = await fetch(`${API_BASE}/api/v1/tasks`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    console.log("Fetched tasks:", data);
    return { status: res.status, data };
  } catch (error: any) {
    return { status: 500, data: { error: error.message } };
  }
}

export async function createTask(token: string, title: string, description: string) {
  try {
    const res = await fetch(`${API_BASE}/api/v1/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, description }),
    });

    const data = await res.json();
    return { status: res.status, data };
  } catch (error: any) {
    return { status: 500, data: { error: error.message } };
  }
}

export async function updateTask(token: string, taskId: string, title: string, description: string, status: string) {
  try {
    const res = await fetch(`${API_BASE}/api/v1/tasks/${taskId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, description, status }),
    });

    const data = await res.json();
    return { status: res.status, data };
  } catch (error: any) {
    return { status: 500, data: { error: error.message } };
  }
}

export async function deleteTask(token: string, taskId: string) {
  try {
    const res = await fetch(`${API_BASE}/api/v1/tasks/${taskId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    return { status: res.status, data };
  } catch (error: any) {
    return { status: 500, data: { error: error.message } };
  }
}
