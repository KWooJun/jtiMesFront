import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const productName = searchParams.get("productName");

  return proxy(request, {
    method: "GET",
    endpoint: `/repairDesign/storeId?productName=${encodeURIComponent(productName || "")}`,
  });
}