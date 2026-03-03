import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

// 입출고 내역 조회
export async function GET(request: NextRequest) {
    return proxy(request, {
        endpoint: "/inventoryManagement/getMaterial",
    });
}

// 입출고 등록
export async function POST(request: NextRequest) {
    const body = await request.json();

    return proxy(request, {
        endpoint: "/inventoryManagement",
        method: "POST",
        body,
    });
}

// 입출고 수정 (사유만)
export async function PUT(request: NextRequest) {
    const body = await request.json();

    return proxy(request, {
        endpoint: "/inventoryManagement",
        method: "PUT",
        body,
    });
}