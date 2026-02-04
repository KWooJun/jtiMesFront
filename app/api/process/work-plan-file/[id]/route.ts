import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> },
) {
    const { id } = await params;
    return proxy(request, {
        method: "GET",
        endpoint: `/workPlanFile/getFileList/${id}`,
    });
}

export async function DOWNLOAD(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> },
) {
    const { id } = await params;
    return proxy(request, {
        method: "GET",
        endpoint: `/workPlanFile/download/${id}`,
    });
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> },
) {
    const { id } = await params;
    return proxy(request, {
        method: "DELETE",
        endpoint: `/workPlanFile/delete/${id}`,
    });
}