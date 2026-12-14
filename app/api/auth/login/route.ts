
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "../../../../lib/db/mongodb";
import User from "../../../../models/User";
import { loginSchema } from "../../../../lib/validation/auth";
import { createSession } from "../../../../lib/auth/session";
import { rateLimit } from "../../../../lib/utils/rate-limit";
import { handleApiError } from "../../../../lib/utils/api-error";

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

    const limit = rateLimit(`login:${ip}`);

    if (!limit.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many login attempts. Please try again later.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(limit.retryAfter),
          },
        }
      );
    }

    // Parse request body
    let body;

    try {
      body = await request.json();
    } catch {
      return handleApiError(new SyntaxError("Invalid JSON"));
    }

    // Validate input
    const result = loginSchema.safeParse(body);

    if (!result.success) {
      return handleApiError(result.error);
    }

    await connectDB();

    const { email, password } = result.data;

    // Find user
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Create session
    await createSession(user._id.toString());

    return NextResponse.json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
