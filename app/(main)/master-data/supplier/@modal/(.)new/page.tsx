"use client";

import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form from "../../_forms/form1";
import Form2 from "../../_forms/form2";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useSupplierPage } from "../../supplierPageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { supplierSchema, SupplierType } from "../../types";

export default function NewSupplierModal() {
  const router = useRouter();
  const { setSelectedRow } = useSupplierPage();
  const { showSuccess, showError } = useAlert();
  const { validate } = useValidation();

  const { control, handleSubmit } = useForm<SupplierType>({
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
      ], // ⭐️ 빈 객체 하나 추가
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "managers",
  });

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
      if (!validate(supplierSchema, data)) {
        return;
      }

      const result = await fetcher.post("/api/master-data/supplier", data);
      console.log("매입처 등록 성공:", result);
      setSelectedRow(result);

      await mutate("/api/master-data/supplier");
      showSuccess("매입처가 성공적으로 등록되었습니다");
      router.back();
    } catch (error) {
      console.error("매입처 등록 오류:", error);
      showError(
          error instanceof Error ? error.message : "매입처 등록에 실패했습니다.",
      );
    }
  };

  return (
      <MyModal isOpen={true} onClose={handleClose} title="매입처 등록">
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