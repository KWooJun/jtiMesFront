"use client";

import { Control } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import { formatBusinessNumber, formatPhoneNumber } from "@/libs/formatter";
import MySelect from "@/components/ui/input/mySelect";

interface FormProps {
  control: Control<any>;
}

export default function Form({ control }: FormProps) {
  return (
    <FormTable noForm>
      <FormRowController
        control={control}
        fields={[
          {
            name: "supplier_name",
            label: "업체명",
            children: <FormInput />,
          },
          {
            name: "business_number",
            label: "사업자등록번호",
            children: <FormInput />,
            format: formatBusinessNumber,
          },
          {
            name: "representative_name",
            label: "대표자명",
            children: <FormInput />,
          },
        ]}
      />
      <FormRowController
        control={control}
        fields={[
          {
            name: "account_number",
            label: "계좌번호",
            children: <FormInput />,
          },
          {
            name: "contact",
            label: "전화번호",
            children: <FormInput />,
            format: formatPhoneNumber,
          },
          {
            name: "fax",
            label: "FAX",
            children: <FormInput />,
            format: formatPhoneNumber,
          },
        ]}
      />
      <FormRowController
        control={control}
        fields={[
          {
            name: "address",
            label: "주소",
            children: <FormInput />,
          },
          {
            name: "is_active",
            label: "사용여부",
            children: (
              <MySelect
                options={[
                  { label: "사용", value: 1 },
                  { label: "미사용", value: 0 },
                ]}
                size="small"
              />
            ),
          },
        ]}
      />
    </FormTable>
  );
}
