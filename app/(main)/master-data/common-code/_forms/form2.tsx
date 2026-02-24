"use client";

import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { useCommonCodePage } from "../commonCodePageContext";
import { useForm } from "react-hook-form";
import { TreeDetailSchema, TreeDetailType } from "../types";
import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import MySelect from "@/components/ui/input/mySelect";
import { fetcher } from "@/libs/fetcher";
import { useEffect } from "react";

export default function Form2() {
  const { validate } = useValidation();
  const { showSuccess, showError } = useAlert();
  const { selectedTree, selectedRow, refreshData, closeModal, setSelectedRow } =
    useCommonCodePage();

  const { control, handleSubmit, reset } = useForm<TreeDetailType>({
    defaultValues: {
      id: selectedRow?.id || 0,
      categoryId: selectedTree?.masterId || 0,
      commonGroup: selectedTree?.name || "",
      code: selectedRow?.code || "",
      codeName: selectedRow?.codeName || "",
      isActive: selectedRow?.isActive ?? 1,
      remark: selectedRow?.remark || "",
    },
  });

  useEffect(() => {
    reset({
      id: selectedRow?.id || 0,
      categoryId: selectedTree?.masterId || 0,
      commonGroup: selectedTree?.name || "",
      code: selectedRow?.code || "",
      codeName: selectedRow?.codeName || "",
      isActive: selectedRow?.isActive ?? 1,
      remark: selectedRow?.remark || "",
    });
  }, [selectedRow]);

  const onSubmit = async (data: TreeDetailType) => {
    try {
      if (!validate(TreeDetailSchema, data)) {
        return;
      }
      const submitData = {
        ...data,
        remark: data.remark === "" ? null : data.remark,
      };
      await fetcher.post(`/api/master-data/common-code`, submitData);
      showSuccess("공통코드가 성공적으로 수정되었습니다.");
      refreshData();
      setSelectedRow(null);
      closeModal?.();
    } catch (error) {
      showError(
        error instanceof Error
          ? error.message
          : "공통코드 수정에 실패했습니다.",
      );
    }
  };

  return (
    <FormTable onSubmit={handleSubmit(onSubmit)}>
      <FormRowController
        control={control}
        fields={[
          {
            name: "commonGroup",
            label: "공통그룹",
            children: <FormInput disabled />,
          },
          {
            name: "categoryId",
            label: "공통그룹아이디",
            children: <FormInput disabled />,
            inputClassName: "hidden",
            labelClassName: "hidden",
          },
          {
            name: "code",
            label: "코드",
            children: <FormInput />,
          },
          {
            name: "codeName",
            label: "코드명",
            children: <FormInput />,
          },
        ]}
      />
      <FormRowController
        control={control}
        fields={[
          {
            name: "isActive",
            label: "사용여부",
            children: (
              <MySelect
                size="small"
                options={[
                  { label: "사용", value: 1 },
                  { label: "미사용", value: 0 },
                ]}
              />
            ),
          },
          {
            name: "remark",
            label: "비고",
            children: <FormInput />,
          },
        ]}
      />
    </FormTable>
  );
}
