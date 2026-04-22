"use client";

interface AlertProps {
  type: "error" | "success" | "info";
  message: string;
}

export default function Alert({ type, message }: AlertProps) {
  const styles = {
    error: "bg-red-100 border-red-400 text-red-700",
    success: "bg-green-100 border-green-400 text-green-700",
    info: "bg-blue-100 border-blue-400 text-blue-700",
  };

  return (
    <div className={`p-3 border rounded ${styles[type]} text-sm`}>
      {message}
    </div>
  );
}
