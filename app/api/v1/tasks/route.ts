
import { NextRequest, NextResponse } from "next/server";
import connectDB from "../../../../lib/db/mongodb";
import Task from "../../../../models/Task";
import { getSession } from "../../../../lib/auth/session";
import { createTaskSchema } from "../../../../lib/validation/task";
import { handleApiError } from "../../../../lib/utils/api-error";

export async function GET() {
  try {
    const userId = await getSession();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const tasks = await Task.find({ userId }).sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      tasks,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = await getSession();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    let body;

    try {
      body = await request.json();
    } catch {
      return handleApiError(new SyntaxError("Invalid JSON"));
    }

    const result = createTaskSchema.safeParse(body);

    if (!result.success) {
      return handleApiError(result.error);
    }

    await connectDB();

    const task = await Task.create({
      ...result.data,
      userId,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Task created successfully",
        task,
      },
      { status: 201 }
    );
  } catch (error) {
    return handleApiError(error);
  }
}
