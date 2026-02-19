import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const repairDesignId = searchParams.get("repairDesignId");

    return proxy(request, {
        endpoint: `/repairDesign/outsourcing?repairDesignId=${repairDesignId}`,
    });
}
