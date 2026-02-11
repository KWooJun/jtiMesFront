import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    return proxy(request, {
        method: "DELETE",
        endpoint: `/storeInspection/visualInspection/${id}`,
    });
}