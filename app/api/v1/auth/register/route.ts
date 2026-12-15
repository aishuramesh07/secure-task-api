
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "../../../../../lib/db/mongodb";
import User from "../../../../../models/User";
import { registerSchema } from "../../../../../lib/validation/auth";
import { createSession } from "../../../../../lib/auth/session";
import { handleApiError } from "../../../../../lib/utils/api-error";

export async function POST(request: NextRequest) {
  try {
    let body;

    try {
      body = await request.json();
    } catch {
      return handleApiError(new SyntaxError("Invalid JSON"));
    }

    const result = registerSchema.safeParse(body);

    if (!result.success) {
      return handleApiError(result.error);
    }

    await connectDB();

    const { name, email, password } = result.data;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Email already registered",
        },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    await createSession(user._id.toString());

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return handleApiError(error);
  }
}
