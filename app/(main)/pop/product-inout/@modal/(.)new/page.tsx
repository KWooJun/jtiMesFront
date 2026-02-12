"use client";

import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form from "../../_forms/form1";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useProductInOutPage } from "../../productInOutPageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { productInOutSchema, ProductInOutType } from "../../types";

export default function NewProductInOutModal() {
  const router = useRouter();
  const { setSelectedRow } = useProductInOutPage();
  const { showSuccess, showError } = useAlert();
  const { validate } = useValidation();

  const { control, handleSubmit } = useForm<ProductInOutType>({
    defaultValues: {
      productName: "",
      customerName: "",
      storeType: ""
    },
  });

  const handleClose = () => {
    router.back();
  };

  const onSubmit = async (data: ProductInOutType) => {
    try {
      if (!validate(productInOutSchema, data)) {
        return;
      }

      const result = await fetcher.post("/api/pop/product-inout/in", data);
      console.log("제품입고 등록 성공:", result);
      setSelectedRow(result);

      await mutate("/api/pop/product-inout/in");
      showSuccess("제품입고가 성공적으로 등록되었습니다");
      router.back();
    } catch (error) {
      console.error("제품입고 등록 오류:", error);
      showError(
        error instanceof Error ? error.message : "제품입고 등록에 실패했습니다."
      );
    }
  };

  return (
    <MyModal isOpen={true} onClose={handleClose} title="제품입고 등록">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Form control={control} />
        <span className="flex justify-end mt-4">
          <MyButton type="submit">저장</MyButton>
        </span>
      </form>
    </MyModal>
  );
}
