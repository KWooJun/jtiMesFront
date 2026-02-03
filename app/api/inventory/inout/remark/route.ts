import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function PUT(request: NextRequest) {  // ← POST에서 PUT으로 변경
    const body = await request.json();
    return proxy(request, {
        method: "PUT",
        endpoint: "/inventoryManagement/remark",
        body,
    });
}