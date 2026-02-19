// app/api/product-names/route.ts
import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  return proxy(request, {
    endpoint: "/storeInfo/productName",
  });
}