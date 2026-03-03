"use client";

import { useRouter, useParams } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { useEffect, useState } from "react";
import { mutate } from "swr";
import MyModal from "@/components/ui/myModal";
import Form from "../../../_forms/form1";
import Form2 from "../../../_forms/form2";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { supplierSchema, SupplierType } from "../../../types";

export default function EditSupplierModal() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [isLoading, setIsLoading] = useState(true);
  const { showSuccess, showError } = useAlert();
  const { validate } = useValidation();

  const { control, handleSubmit, reset } = useForm<SupplierType>({
    defaultValues: {
      supplier_name: "",
      business_number: "",
      representative_name: "",
      account_number: "",
      contact: "",
      fax: "",
      address: "",
      is_active: 1,
      managers: [
        {
          name: "",
          position: "",
          department_name: "",
          phone_number: "",
          email: "",
          role: "",
        }
      ], // ⭐️ 기본값에 빈 객체 하나 추가
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "managers",
  });

  useEffect(() => {
    const loadSupplierData = async () => {
      try {
        setIsLoading(true);
        const data = (await fetcher.get(
            `/api/master-data/supplier?id=${id}`,
        )) as SupplierType;

        const managers = data.managers?.map((manager) => ({
          name: manager.name || "",
          position: manager.position || "",
          department_name: manager.department_name || "",
          phone_number: manager.phone_number || "",
          email: manager.email || "",
          role: manager.role || "",
        })) || [];

        reset({
          supplier_name: data.supplier_name || "",
          business_number: data.business_number || "",
          representative_name: data.representative_name || "",
          account_number: data.account_number || "",
          contact: data.contact || "",
          fax: data.fax || "",
          address: data.address || "",
          is_active: data.is_active,
          managers: managers.length > 0 ? managers : [
            {
              name: "",
              position: "",
              department_name: "",
              phone_number: "",
              email: "",
              role: "",
            }
          ], // ⭐️ 담당자가 없으면 빈 객체 하나 추가
        });
      } catch (error) {
        console.error("매입처 정보 조회 오류:", error);
        showError("매입처 정보를 불러오는데 실패했습니다.");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      loadSupplierData();
    }
  }, [id, reset, showError]);

  const handleClose = () => {
    router.back();
  };

  const handleAddRow = () => {
    append({
      name: "",
      position: "",
      department_name: "",
      phone_number: "",
      email: "",
      role: "",
    });
  };

  const onSubmit = async (data: SupplierType) => {
    try {
      // 스키마 검증
      if (!validate(supplierSchema, data)) {
        return;
      }

      const result = await fetcher.put("/api/master-data/supplier", {
        id,
        ...data,
      });
      console.log("매입처 수정 성공:", result);

      await mutate("/api/master-data/supplier");
      mutate(`/api/master-data/supplier/manager?supplier_id=${id}`);

      showSuccess("매입처가 성공적으로 수정되었습니다");
      router.back();
    } catch (error) {
      console.error("매입처 수정 오류:", error);
      showError(
          error instanceof Error ? error.message : "매입처 수정에 실패했습니다.",
      );
    }
  };

  return (
      <MyModal isOpen={true} onClose={handleClose} title="매입처 수정">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Form control={control} />
          <div className="flex justify-between mt-4 border-t border-gray-300 pt-2">
            <span className="text-sm font-semibold">담당자 정보</span>
            <MyButton type="button" variant="success" onClick={handleAddRow}>
              추가
            </MyButton>
          </div>
          {fields.map((field, index) => (
              <div key={field.id} className="relative mt-4">
                <div className="flex justify-end items-center mb-2">
                  <MyButton
                      type="button"
                      variant="danger"
                      onClick={() => remove(index)}
                  >
                    삭제
                  </MyButton>
                </div>
                <Form2 control={control} index={index} />
              </div>
          ))}
          <span className="flex justify-end mt-4">
          <MyButton type="submit">저장</MyButton>
        </span>
        </form>
      </MyModal>
  );
}