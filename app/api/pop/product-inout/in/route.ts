import { NextRequest } from "next/server";
import { proxy } from "@/libs/apiProxy";

export async function GET(request: NextRequest) {
    return proxy(request, {
        endpoint: "/itemInOut/itemIn",
    });
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    return proxy(request, {
        method: "POST",
        endpoint: "/itemInOut/itemIn",
        body,
    });
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    return proxy(request, {
        method: "DELETE",
        endpoint: `/inventoryManagement/${id}`,
    });
}