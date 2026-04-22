"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { register } from "@/lib/api";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";

interface RegisterFormProps {
  onSwitchToLogin: () => void;
}

export default function RegisterForm({ onSwitchToLogin }: RegisterFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    isAdmin: false,
    adminKey: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError("Please fill in all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (formData.isAdmin && !formData.adminKey) {
      setError("Admin key is required to register as admin");
      return;
    }

    setLoading(true);
    const { status, data } = await register(
      formData.name,
      formData.email,
      formData.password,
      formData.isAdmin ? formData.adminKey : undefined
    );
    setLoading(false);

    if (status === 201) {
      setSuccess("Registration successful! Redirecting to login...");
      setTimeout(() => {
        router.push("/");
        onSwitchToLogin();
      }, 1500);
    } else {
      setError(data.message || "Registration failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <Alert type="error" message={error} />}
      {success && <Alert type="success" message={success} />}

      <Input
        label="Full Name"
        placeholder="John Doe"
        value={formData.name}
        onChange={(value) => handleChange("name", value)}
        disabled={loading}
      />

      <Input
        label="Email"
        type="email"
        placeholder="your@email.com"
        value={formData.email}
        onChange={(value) => handleChange("email", value)}
        disabled={loading}
      />

      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        value={formData.password}
        onChange={(value) => handleChange("password", value)}
        disabled={loading}
      />

      <Input
        label="Confirm Password"
        type="password"
        placeholder="••••••••"
        value={formData.confirmPassword}
        onChange={(value) => handleChange("confirmPassword", value)}
        disabled={loading}
      />

      <div className="border-t pt-4">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.isAdmin}
            onChange={(e) => handleChange("isAdmin", e.target.checked)}
            className="w-4 h-4 rounded border-gray-300 focus:ring-indigo-500"
            disabled={loading}
          />
          <span className="text-sm text-gray-700 font-medium">Register as Admin</span>
        </label>
      </div>

      {formData.isAdmin && (
        <div className="bg-blue-50 border border-blue-200 rounded p-3 space-y-3">
          <p className="text-xs text-gray-700">
            <span className="font-semibold">Admin Registration:</span> Enter the secret admin key to register as administrator.
          </p>
          <Input
            label="Admin Secret Key"
            type="password"
            placeholder="Enter admin key"
            value={formData.adminKey}
            onChange={(value) => handleChange("adminKey", value)}
            disabled={loading}
          />
        </div>
      )}

      <Button type="submit" disabled={loading}>
        {loading ? "Creating Account..." : "Create Account"}
      </Button>

      <p className="text-center text-gray-600 text-sm">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-indigo-600 hover:underline font-medium"
        >
          Sign in
        </button>
      </p>
    </form>
  );
}
