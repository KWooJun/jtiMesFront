import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  return proxy(request, {
    endpoint: `/storeInspection/mechanicalInspection/ASSCYClearance?storeId=${id}`,
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  return proxy(request, {
    method: "POST",
    endpoint: "/storeInspection/mechanicalInspection/ASSCYClearance",
    body,
  });
}