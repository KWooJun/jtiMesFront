// app/api/process/work-plan-file/route.ts
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_BACKEND_URL;

export async function POST(request: NextRequest) {
    try {
        const token = request.cookies.get("token")?.value;

        if (!token) {
            return NextResponse.json(
                { error: "인증이 필요합니다." },
                { status: 401 },
            );
        }

        // FormData 그대로 가져오기
        const formData = await request.formData();

        const url = `${BACKEND_URL}/repairHistoryFile/upload`;

        console.log("파일 업로드 요청:", url);

        // 백엔드로 FormData 전송
        const response = await fetch(url, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                // Content-Type은 명시하지 않음 (FormData가 자동 설정)
            },
            body: formData,
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error("파일 업로드 실패:", {
                status: response.status,
                error: errorData,
            });
            return NextResponse.json(
                { error: errorData.error || "파일 업로드에 실패했습니다." },
                { status: response.status },
            );
        }

        const data = await response.json();
        console.log("파일 업로드 성공:", data);

        return NextResponse.json(data);

    } catch (error) {
        console.error("파일 업로드 오류:", error);
        return NextResponse.json(
            { error: "파일 업로드 중 오류가 발생했습니다." },
            { status: 500 },
        );
    }
}