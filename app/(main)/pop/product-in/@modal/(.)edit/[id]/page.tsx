"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useProductInPage } from "../../../productInPageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { productInSchema, ProductInType } from "../../../types";

export default function EditProductInModal() {
    const router = useRouter();
    const { selectedRow, setSelectedRow } = useProductInPage();
    const { showSuccess, showError } = useAlert();
    const { validate } = useValidation();

    const { control, handleSubmit, setValue } = useForm<ProductInType>({
        defaultValues: {
            id: selectedRow.id || 0,
            productId: selectedRow.productId || 0,
            productName: selectedRow.productName || "",
            customerName: selectedRow.customerName || "",
            storeDivision: selectedRow.storeDivision || ""
        },
    });

    const handleClose = () => {
        router.back();
    };

    const onSubmit = async (data: ProductInType) => {
        try {
            if (!validate(productInSchema, data)) {
                return;
            }

            const result = await fetcher.post("/api/pop/product-inout/in", data);
            console.log("제품입고 수정 성공:", result);
            setSelectedRow(result);

            await mutate("/api/pop/product-inout/in");
            showSuccess("제품입고가 성공적으로 수정되었습니다");
            router.back();
        } catch (error) {
            console.error("제품입고 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "제품입고 수정에 실패했습니다."
            );
        }
    };

    return (
        <MyModal isOpen={true} onClose={handleClose} title="제품입고 수정">
            <form onSubmit={handleSubmit(onSubmit)}>
                <Form2 control={control} setValue={setValue}/>

                <span className="flex justify-end mt-4">
                    <MyButton type="submit">저장</MyButton>
                </span>
            </form>
        </MyModal>
    );
}