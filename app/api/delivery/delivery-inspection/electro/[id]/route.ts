import { NextRequest } from "next/server";
import { proxy } from "@/libs/apiProxy";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> },
) {
    const { id } = await params;
    return proxy(request, {
        method: "GET",
        endpoint: `/deliveryInspection/getElectroInspection/${id}`,
    });
}


export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> },
) {
    const { id } = await params;
    return proxy(request, {
        method: "DELETE",
        endpoint: `/deliveryInspection/electroDelete/${id}`,
    });
}
