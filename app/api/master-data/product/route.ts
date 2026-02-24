import { NextRequest } from "next/server";
import { proxy } from "@/libs/apiProxy";

export async function GET(request: NextRequest) {
  return proxy(request, {
    endpoint: "/productMange",
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  return proxy(request, {
    method: "POST",
    endpoint: "/productMange",
    body,
  });
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  return proxy(request, {
    method: "DELETE",
    endpoint: `/productMange/${id}`,
  });
}
