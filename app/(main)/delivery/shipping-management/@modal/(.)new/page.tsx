"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import MyModal from "@/components/ui/myModal";
import Form from "../../_forms/form1";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useProductOutPage } from "../../productOutPageContext";
import { useAlert } from "@/hooks/useAlert";
import { productOutSchema, ProductOutType } from "../../types";

export default function NewProductOutModal() {
  const router = useRouter();
  const { setSelectedRow } = useProductOutPage();
  const { showSuccess, showError, showWarning } = useAlert();

  const { control, handleSubmit, setValue } = useForm<ProductOutType>({
    resolver: zodResolver(productOutSchema),
    defaultValues: {
      productId: 0,
      projectId: "",
      productName: "",
      status: "",
    },
  });

  const handleClose = () => {
    router.back();
  };

  const onSubmit = async (data: ProductOutType) => {
    try {
      const result = await fetcher.post("/api/delivery/product-out", data);
      console.log("제품출고관리 등록 성공:", result);
      setSelectedRow(result);

      await mutate("/api/delivery/product-out");
      showSuccess("제품출고관리가 성공적으로 등록되었습니다");
      router.back();
    } catch (error) {
      console.error("제품출고관리 등록 오류:", error);
      showError(
          error instanceof Error ? error.message : "제품출고관리 등록에 실패했습니다."
      );
    }
  };

  const onError = (formErrors: any) => {
    const messages = Object.values(formErrors)
        .map((err: any) => err.message)
        .filter(Boolean)
        .join(", ");
    if (messages) {
      showWarning(`${messages}(을)를 확인해주세요`);
    }
  };

  return (
      <MyModal isOpen={true} onClose={handleClose} title="제품출고관리 등록">
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <Form control={control} setValue={setValue} />
          <span className="flex justify-end mt-4">
          <MyButton type="submit">저장</MyButton>
        </span>
        </form>
      </MyModal>
  );
}