import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  return proxy(request, {
    endpoint: "/materialManage",
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  return proxy(request, {
    method: "POST",
    endpoint: "/materialManage",
    body,
  });
}
