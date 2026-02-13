import { base_info_customer } from "@/generated/prisma/client";
import { prisma } from "@/libs/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get("id");

    if (id) {
      const supplier = await prisma.base_info_customer.findUnique({
        where: {
          id: BigInt(id),
        },
        include: {
          managers: true,
        },
      });
      if (!supplier) {
        return NextResponse.json(
          { error: "매입처를 찾을 수 없습니다." },
          { status: 404 },
        );
      }

      return NextResponse.json({
        ...supplier,
        id: supplier.id.toString(),
        supplier_name: supplier.customer_name,
        managers:
          supplier.managers?.map((manager) => ({
            ...manager,
            id: manager.id.toString(),
            customer_id: manager.customer_id.toString(),
          })) || [],
      });
    }

    const suppliers = await prisma.base_info_customer.findMany({
      where: {
        is_exist: 1,
        division: "매입처",
      },
      orderBy: { id: "desc" },
    });

    return NextResponse.json(
      suppliers.map((supplier: base_info_customer) => ({
        ...supplier,
        id: supplier.id.toString(),
        supplier_name: supplier.customer_name,
      })),
    );
  } catch (error) {
    console.error("매입처 조회 오류:", error);
    return NextResponse.json(
      {
        error: "매입처 조회에 실패했습니다.",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { managers, supplier_name, ...supplierData } = body;

    const newSupplier = await prisma.base_info_customer.create({
      data: {
        customer_name: supplier_name,
        account_number: supplierData.account_number,
        address: supplierData.address,
        business_number: supplierData.business_number,
        contact: supplierData.contact,
        representative_name: supplierData.representative_name,
        fax: supplierData.fax,
        is_active: supplierData.is_active ? 1 : 0,
        division: "매입처",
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
        ...newSupplier,
        id: newSupplier.id.toString(),
        supplier_name: newSupplier.customer_name,
        managers:
          newSupplier.managers?.map((manager) => ({
            ...manager,
            id: manager.id.toString(),
            customer_id: manager.customer_id.toString(),
          })) || [],
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("매입처 생성 오류:", error);
    return NextResponse.json(
      {
        error: "매입처 생성에 실패했습니다.",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, managers, supplier_name, ...supplierData } = body;

    if (!id) {
      return NextResponse.json(
        { error: "매입처 ID가 필요합니다." },
        { status: 400 },
      );
    }

    const updatedSupplier = await prisma.base_info_customer.update({
      where: { id: BigInt(id) },
      data: {
        customer_name: supplier_name,
        account_number: supplierData.account_number,
        address: supplierData.address,
        business_number: supplierData.business_number,
        contact: supplierData.contact,
        representative_name: supplierData.representative_name,
        fax: supplierData.fax,
        is_active: supplierData.is_active ? 1 : 0,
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
      ...updatedSupplier,
      id: updatedSupplier.id.toString(),
      supplier_name: updatedSupplier.customer_name,
      managers:
        updatedSupplier.managers?.map((manager) => ({
          ...manager,
          id: manager.id.toString(),
          customer_id: manager.customer_id.toString(),
        })) || [],
    });
  } catch (error: any) {
    console.error("매입처 수정 오류:", error);

    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "매입처를 찾을 수 없습니다." },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { error: "매입처 수정에 실패했습니다." },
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
        { error: "매입처 ID가 필요합니다." },
        { status: 400 },
      );
    }

    await prisma.base_info_customer.update({
      where: { id: BigInt(id) },
      data: { is_exist: 0 },
    });

    return NextResponse.json(
      { message: "매입처가 성공적으로 삭제되었습니다." },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("매입처 삭제 오류:", error);

    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "매입처를 찾을 수 없습니다." },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { error: "매입처 삭제에 실패했습니다." },
      { status: 500 },
    );
  }
}
