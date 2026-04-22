import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Task from "@/models/Task";
import { verifyToken } from "@/middleware/auth";
import { taskSchema } from "@/validations/taskValidation";
import { authorize } from "@/utils/authorize";
import { Permission } from "@/utils/permissions";

// CREATE TASK
export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const user = verifyToken(req);

    // RBAC Check
    authorize(user.role, Permission.CREATE_TASK);

    const body = await req.json();

    const result = taskSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: result.error.message },
        { status: 400 }
      );
    }

    const task = await Task.create({
      ...result.data,
      user: user.id,
    });

    return NextResponse.json(
      { message: "Task created", task },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || "Server Error" },
      { status: 500 }
    );
  }
}


// GET TASKS
export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const user = verifyToken(req);

    let tasks;

    if (user.role === "admin") {
      // RBAC check
      authorize(user.role, Permission.VIEW_ALL_TASK);

      tasks = await Task.find().populate("user", "name email");
    } else {
      // RBAC check
      authorize(user.role, Permission.VIEW_OWN_TASK);

      tasks = await Task.find({ user: user.id });
    }

    return NextResponse.json({ tasks }, { status: 200 });

  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || "Server Error" },
      { status: 500 }
    );
  }
}