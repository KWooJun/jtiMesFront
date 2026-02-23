import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_BACKEND_URL;

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    const response = await fetch(`${BACKEND_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      return NextResponse.json(
          { error: "로그인에 실패했습니다." },
          { status: 401 }
      );
    }

    const { accessToken, refreshToken, roles, loginStatus, pwChange } = await response.json();

    const res = NextResponse.json({
      success: true,
      roles,
      loginStatus,
      pwChange,
    });

    res.cookies.set("token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 10,
      path: "/",
    });

    res.cookies.set("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    res.cookies.set("roles", JSON.stringify(roles), {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 10,
      path: "/",
    });

    return res;
  } catch (error) {
    console.error("로그인 오류:", error);
    return NextResponse.json(
        { error: "로그인 처리 중 오류가 발생했습니다." },
        { status: 500 }
    );
  }
}