import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import MySelect from "@/components/ui/input/mySelect";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { useForm } from "react-hook-form";
import { MaterialTransactionCreateSchema, MaterialTransactionCreateType } from "../types";
import { fetcher } from "@/libs/fetcher";
import { useTransactionPage } from "../context";

export default function Form2() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedRow, selectedMaterial, refreshData, closeModal } = useTransactionPage();

    const { control, handleSubmit } = useForm<MaterialTransactionCreateType>({
        defaultValues: {
            id: selectedRow?.id || 0,
            materialId: selectedMaterial?.id || 0,
            quantity: selectedRow?.quantity || 0,
            reason: selectedRow?.reason || "",
            division: selectedRow?.division || 0,
        },
    });

    const onSubmit = async (data: MaterialTransactionCreateType) => {
        try {
            if (!selectedRow?.id) {
                showError("수정할 수불 내역을 선택하세요.");
                return;
            }

            const payload = {
                id: selectedRow.id,
                materialId: selectedMaterial.id,
                quantity: data.quantity,
                reason: data.reason,
                division: data.division,
            };

            if (!validate(MaterialTransactionCreateSchema, payload)) return;

            await fetcher.post("/api/inventory/inventoryManage", payload);

            showSuccess("수불 내역이 성공적으로 수정되었습니다.");
            refreshData();
            closeModal?.();
        } catch (error) {
            showError(
                error instanceof Error
                    ? error.message
                    : "수불 내역 수정에 실패했습니다."
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "division",
                        label: "구분",
                        children: (
                            <MySelect
                                options={[
                                    { label: "입고", value: 1 },
                                    { label: "출고", value: 2 },
                                ]}
                            />
                        )
                    },
                    {
                        name: "quantity",
                        label: "수량",
                        children: <FormInput type="number" placeholder="수량을 입력하세요" />
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "reason",
                        label: "사유",
                        children: <FormInput placeholder="사유를 입력하세요" />
                    },
                ]}
            />
        </FormTable>
    );
}