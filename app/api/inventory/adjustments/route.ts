import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const materialId = searchParams.get("materialId");

    return proxy(request, {
        endpoint: `/adjustment${materialId ? `?materialId=${materialId}` : ""}`,
    });
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    return proxy(request, {
        method: "POST",
        endpoint: "/adjustment",
        body,
    });
}

export async function PUT(request: NextRequest) {  // ← 추가!
    const body = await request.json();

    return proxy(request, {
        method: "PUT",
        endpoint: "/adjustment",
        body,
    });
}