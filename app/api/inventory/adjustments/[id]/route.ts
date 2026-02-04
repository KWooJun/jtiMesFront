import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    return proxy(request, {
        method: "PUT",
        endpoint: `/adjustment/${id}`,  // ← /inventoryManagement/adjustment에서 /adjustment로 변경
    });
}