import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_BACKEND_URL;

interface ProxyOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  body?: any;
  endpoint: string;
}

export async function proxy(
  request: NextRequest,
  options: ProxyOptions,
): Promise<NextResponse> {
  try {
    const token = request.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "인증이 필요합니다." },
        { status: 401 },
      );
    }

    const fetchOptions: RequestInit = {
      method: options.method || "GET",
      headers: {
        ...(options.body && { "Content-Type": "application/json" }),
        Authorization: `Bearer ${token}`,
      },
      ...(options.body && { body: JSON.stringify(options.body) }),
    };

    const url = `${BACKEND_URL}${options.endpoint}`;

    // 요청 로깅
    console.log("API 요청:", {
      url,
      method: options.method || "GET",
      headers: {
        ...fetchOptions.headers,
      },
      body: options.body,
    });

    const response = await fetch(url, fetchOptions);

    if (!response.ok) {
      let errorData: any = {};
      let errorText = "";

      const contentType = response.headers.get("content-type");

      try {
        if (contentType && contentType.includes("application/json")) {
          errorData = await response.json();
        } else {
          errorText = await response.text();
        }
      } catch (e) {
        errorText = await response.text().catch(() => "");
      }

      console.log("API 응답 (실패):", {
        url,
        status: response.status,
        statusText: response.statusText,
        error: errorData,
        text: errorText,
      });

      // 백엔드 에러 메시지 추출
      const errorMessage =
        errorData.message ||
        errorData.error ||
        errorData.details ||
        errorText ||
        "요청에 실패했습니다.";

      return NextResponse.json(
        {
          error: errorMessage,
          message: errorMessage,
        },
        { status: response.status },
      );
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      const data = await response.json();
      console.log("API 응답 (성공):", {
        url,
        status: response.status,
        data,
      });
      return NextResponse.json(data);
    } else {
      // 파일 다운로드인 경우 (바이너리)
      const contentDisposition = response.headers.get("Content-Disposition");
      if (contentDisposition && contentDisposition.includes("attachment")) {
        const data = await response.arrayBuffer();
        console.log("API 응답 (성공 - 바이너리):", {
          url,
          status: response.status,
          size: data.byteLength,
        });
        return new NextResponse(data, {
          status: response.status,
          headers: {
            "Content-Type": contentType || "application/octet-stream",
            "Content-Disposition": contentDisposition,
          },
        });
      }

      // 일반 텍스트 응답
      const text = await response.text();
      console.log("API 응답 (성공):", {
        url,
        status: response.status,
        text,
      });
      return NextResponse.json({ message: text });
    }
  } catch (error) {
    console.error("API 프록시 오류:", {
      url: `${BACKEND_URL}${options.endpoint}`,
      method: options.method || "GET",
      error,
    });
    return NextResponse.json(
      { error: "요청 처리 중 오류가 발생했습니다." },
      { status: 500 },
    );
  }
}
