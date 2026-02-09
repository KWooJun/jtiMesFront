"use client";

import { Control } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";

interface FormProps {
  control: Control<any>;
}

export default function RemarkForm({ control }: FormProps) {
  return (
    <FormTable noForm>
      <FormRowController
        control={control}
        fields={[
          {
            name: "remark",
            label: "비고",
            children: <FormInput placeholder="비고를 입력하세요" />,
          },
        ]}
      />
    </FormTable>
  );
}
