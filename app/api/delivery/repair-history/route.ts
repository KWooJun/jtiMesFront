import { NextRequest } from "next/server";
import { proxy } from "@/libs/apiProxy";

export async function GET(request: NextRequest) {
    return proxy(request, {
        endpoint: `/itemFixHistory/getProductList`,
    });
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    return proxy(request, {
        method: "POST",
        endpoint: "/itemFixHistory/upsert",
        body,
    });
}