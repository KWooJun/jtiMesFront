import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function DELETE(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  return proxy(request, {
    method: "DELETE",
    endpoint: `/storeInspection/electroInspection/${id}`,  // electroInspection으로 수정
  });
}