import { NextRequest } from "next/server";
import { proxy } from "@/libs/apiProxy";

export async function GET(request: NextRequest) {
    return proxy(request, {
        endpoint: `/infoByProcess/getProductList`,
    });
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    return proxy(request, {
        method: "POST",
        endpoint: "/infoByProcess/upsert",
        body,
    });
}