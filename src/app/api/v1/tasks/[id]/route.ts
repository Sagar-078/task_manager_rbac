import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Task from "@/models/Task";
import { verifyToken } from "@/middleware/auth";
import { taskSchema } from "@/validations/taskValidation";
import { authorize } from "@/utils/authorize";
import { Permission } from "@/utils/permissions";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const user = verifyToken(req);

    const { id } = await context.params; 

    const task = await Task.findById(id);

    if (!task) {
      return NextResponse.json(
        { message: "Task not found" },
        { status: 404 }
      );
    }

    // RBAC + Ownership
    if (user.role === "admin") {
      authorize(user.role, Permission.VIEW_ALL_TASK);
    } else {
      authorize(user.role, Permission.VIEW_OWN_TASK);

      if (task.user.toString() !== user.id) {
        return NextResponse.json(
          { message: "Forbidden" },
          { status: 403 }
        );
      }
    }

    return NextResponse.json({ task }, { status: 200 });

  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || "Server Error" },
      { status: 500 }
    );
  }
}



// UPDATE TASK
export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const user = verifyToken(req);
    const { id } = await context.params;
    const task = await Task.findById(id);

    if (!task) {
      return NextResponse.json(
        { message: "Task not found" },
        { status: 404 }
      );
    }

    // RBAC + Ownership
    if (user.role === "admin") {
      // optional
      // authorize(user.role, Permission.UPDATE_TASK);
    } else {
      authorize(user.role, Permission.UPDATE_TASK);

      if (task.user.toString() !== user.id) {
        return NextResponse.json(
          { message: "Forbidden" },
          { status: 403 }
        );
      }
    }

    const body = await req.json();

    const result = taskSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: result.error.message },
        { status: 400 }
      );
    }

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      result.data,
      { new: true }
    );

    return NextResponse.json(
      { message: "Task updated", task: updatedTask },
      { status: 200 }
    );

  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || "Server Error" },
      { status: 500 }
    );
  }
}




export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const user = verifyToken(req);
    const { id } = await context.params;

    const task = await Task.findById(id);

    if (!task) {
      return NextResponse.json(
        { message: "Task not found" },
        { status: 404 }
      );
    }

    // 🔐 RBAC + Ownership

    // ADMIN → can delete anything
    if (user.role === "admin") {
      authorize(user.role, Permission.DELETE_TASK);
    } 
    // USER → only own task
    else {
      authorize(user.role, Permission.DELETE_TASK);

      if (task.user.toString() !== user.id) {
        return NextResponse.json(
          { message: "Forbidden" },
          { status: 403 }
        );
      }
    }

    await Task.findByIdAndDelete(id);

    return NextResponse.json(
      { message: "Task deleted" },
      { status: 200 }
    );

  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || "Server Error" },
      { status: 500 }
    );
  }
}