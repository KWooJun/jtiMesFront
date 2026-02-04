import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const materialId = searchParams.get("materialId");

    const endpoint = materialId
        ? `/inventoryManagement/detail?materialId=${materialId}`
        : "/inventoryManagement";

    return proxy(request, {
        endpoint,
    });
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    return proxy(request, {
        method: "POST",
        endpoint: "/inventoryManagement",
        body,
    });
}

export async function PUT(request: NextRequest) {
    const body = await request.json();
    return proxy(request, {
        method: "PUT",
        endpoint: "/inventoryManagement",
        body,
    });
}