import { base_info_customer } from "@/generated/prisma/client";
import { prisma } from "@/libs/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get("id");
    if (id) {
      const customer = await prisma.base_info_customer.findUnique({
        where: {
          id: BigInt(id),
        },
        include: {
          managers: true,
        },
      });
      if (!customer) {
        return NextResponse.json(
          { error: "고객사를 찾을 수 없습니다." },
          { status: 404 },
        );
      }

      return NextResponse.json({
        ...customer,
        id: customer.id.toString(),
        managers:
          customer.managers?.map((manager) => ({
            ...manager,
            id: manager.id.toString(),
            customer_id: manager.customer_id.toString(),
          })) || [],
      });
    }

    const customers = await prisma.base_info_customer.findMany({
      where: { is_exist: 1, division: "고객사" },
      orderBy: { id: "desc" },
    });
    return NextResponse.json(
      customers.map((customer: base_info_customer) => ({
        ...customer,
        id: customer.id.toString(),
      })),
    );
  } catch (error) {
    console.error("고객사 조회 오류 상세:", error);
    console.error(
      "에러 스택:",
      error instanceof Error ? error.stack : "스택 없음",
    );
    return NextResponse.json(
      {
        error: "고객사 조회에 실패했습니다.",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { managers, ...customerData } = body;

    const newCustomer = await prisma.base_info_customer.create({
      data: {
        account_number: customerData.account_number,
        address: customerData.address,
        business_number: customerData.business_number,
        contact: customerData.contact,
        customer_name: customerData.customer_name,
        representative_name: customerData.representative_name,
        fax: customerData.fax,
        is_active: customerData.is_active ? 1 : 0,
        division: "고객사",
        ...(managers &&
          managers.length > 0 && {
            managers: {
              create: managers.map((manager: any) => ({
                name: manager.name,
                department_name: manager.department_name,
                position: manager.position,
                phone_number: manager.phone_number,
                email: manager.email,
                role: manager.role,
              })),
            },
          }),
      },
      include: {
        managers: true,
      },
    });

    return NextResponse.json(
      {
        ...newCustomer,
        id: newCustomer.id.toString(),
        managers:
          newCustomer.managers?.map((manager) => ({
            ...manager,
            id: manager.id.toString(),
            customer_id: manager.customer_id.toString(),
          })) || [],
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("고객사 생성 오류:", error);
    return NextResponse.json(
      {
        error: "고객사 생성에 실패했습니다.",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, managers, ...customerData } = body;

    if (!id) {
      return NextResponse.json(
        { error: "고객사 ID가 필요합니다." },
        { status: 400 },
      );
    }

    const updatedCustomer = await prisma.base_info_customer.update({
      where: { id: BigInt(id) },
      data: {
        account_number: customerData.account_number,
        address: customerData.address,
        business_number: customerData.business_number,
        contact: customerData.contact,
        customer_name: customerData.customer_name,
        representative_name: customerData.representative_name,
        fax: customerData.fax,
        is_active: customerData.is_active ? 1 : 0,
        ...(managers && {
          managers: {
            deleteMany: {},
            ...(managers.length > 0 && {
              create: managers.map((manager: any) => ({
                name: manager.name,
                department_name: manager.department_name,
                position: manager.position,
                phone_number: manager.phone_number,
                email: manager.email,
                role: manager.role,
              })),
            }),
          },
        }),
      },
      include: {
        managers: true,
      },
    });

    return NextResponse.json({
      ...updatedCustomer,
      id: updatedCustomer.id.toString(),
      managers:
        updatedCustomer.managers?.map((manager) => ({
          ...manager,
          id: manager.id.toString(),
          customer_id: manager.customer_id.toString(),
        })) || [],
    });
  } catch (error: any) {
    console.error("고객사 수정 오류:", error);

    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "고객사를 찾을 수 없습니다." },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { error: "고객사 수정에 실패했습니다." },
      { status: 500 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "고객사 ID가 필요합니다." },
        { status: 400 },
      );
    }

    await prisma.base_info_customer.update({
      where: { id: BigInt(id) },
      data: { is_exist: 0 },
    });

    return NextResponse.json(
      { message: "고객사가 성공적으로 삭제되었습니다." },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("고객사 삭제 오류:", error);

    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "고객사를 찾을 수 없습니다." },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { error: "고객사 삭제에 실패했습니다." },
      { status: 500 },
    );
  }
}
