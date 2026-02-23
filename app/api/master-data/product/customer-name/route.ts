// app/api/master-data/product/customer-name/route.ts
import { NextRequest } from "next/server";
import { proxy } from "@/libs/apiProxy";

export async function GET(request: NextRequest) {
  return proxy(request, {
    endpoint: "/productMange/customerName",
  });
}