import { NextRequest } from "next/server";
import { proxy } from "@/libs/apiProxy";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");
  const facilityName = searchParams.get("facilityName");

  const params = new URLSearchParams();
  if (startDate) params.append("startDate", startDate);
  if (endDate) params.append("endDate", endDate);
  if (facilityName) params.append("facilityName", facilityName);

  const endpoint = params.toString()
    ? `/totalElectro/getAll?${params.toString()}`
    : `/totalElectro/getAll`;

  return proxy(request, {
    endpoint,
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  return proxy(request, {
    method: "POST",
    endpoint: "/totalElectro/upsert",
    body,
  });
}
