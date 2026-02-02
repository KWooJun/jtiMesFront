import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { useForm } from "react-hook-form";
import { MaterialSchema, MaterialType } from "../types";
import { fetcher } from "@/libs/fetcher";
import { usePage } from "@/app/(main)/inventory/materials/context";

export default function Form1() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { refreshData, closeModal } = usePage();  // ← closeModal 추가

    const { control, handleSubmit, reset } = useForm<MaterialType>({
        defaultValues: {
            materialName: "",
            materialDivision: "",
            standard: "",
            manufacturingCompany: "",
            unit: "",
        },
    });

    const onSubmit = async (data: MaterialType) => {
        try {
            if (!validate(MaterialSchema, data)) return;
            await fetcher.post("/api/inventory/materials", data);

            showSuccess("자재품목이 성공적으로 등록되었습니다.");
            reset();            // 폼 초기화
            refreshData();      // 목록 갱신
            closeModal?.();     // ← 모달 닫기

        } catch (error) {
            showError(
                error instanceof Error
                    ? error.message
                    : "자재품목 등록에 실패했습니다.",
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <FormRowController
                control={control}
                fields={[
                    { name: "materialName", label: "자재명", children: <FormInput /> },
                    {
                        name: "materialDivision",
                        label: "자재구분",
                        children: <FormInput />,
                    },
                    {
                        name: "manufacturingCompany",
                        label: "제조/구매 업체명",
                        children: <FormInput />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    { name: "standard", label: "규격/사양", children: <FormInput /> },
                    {
                        name: "unit",
                        label: "단위",
                        children: <FormInput />,
                    },
                ]}
            />
        </FormTable>
    );
}