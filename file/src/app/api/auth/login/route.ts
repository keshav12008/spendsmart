import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, password, role } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required fields." },
        { status: 400 }
      );
    }

    // Role-based credential verification demo
    const validRoles = ["admin", "hr", "employee"];
    if (!validRoles.includes(role)) {
      return NextResponse.json(
        { message: "Invalid role specified." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Successfully authenticated as ${role.toUpperCase()}`,
      token: "demo_jwt_token_" + Buffer.from(email).toString("base64"),
      user: {
        email,
        role,
        name: role === "admin" ? "Alex Johnson (Admin)" : role === "hr" ? "Elena Rostova (HR)" : "Arthur Pendelton (Staff)",
        permissions: ["full_access"],
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || "Internal server error." },
      { status: 500 }
    );
  }
}
