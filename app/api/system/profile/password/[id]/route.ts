import { NextRequest } from "next/server";
import { proxy } from "@/libs/apiProxy";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = await request.json();

  return proxy(request, {
    method: "PATCH",
    endpoint: `/api/system/profile/password/${id}`,
    body,
  });
}
