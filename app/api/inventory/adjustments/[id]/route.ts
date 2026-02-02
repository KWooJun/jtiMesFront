import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const body = await request.json();

    return proxy(request, {
        method: "PUT",
        endpoint: `/adjustment/${id}`,
        body,
    });
}