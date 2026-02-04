import { NextRequest } from "next/server";
import { proxy } from "@/libs/apiProxy";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> },
) {
    const { id } = await params;
    return proxy(request, {
        method: "GET",
        endpoint: `/repairHistoryFile/getFileList/${id}`,
    });
}

export async function DOWNLOAD(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> },
) {
    const { id } = await params;
    return proxy(request, {
        method: "GET",
        endpoint: `/repairHistoryFile/download/${id}`,
    });
}


export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> },
) {
    const { id } = await params;
    return proxy(request, {
        method: "DELETE",
        endpoint: `/repairHistoryFile/delete/${id}`,
    });
}
