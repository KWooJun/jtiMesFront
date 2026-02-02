import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const materialId = searchParams.get("materialId");

    // materialId가 있으면 상세 조회, 없으면 목록 조회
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