"use client";

import { Control, UseFormSetValue } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";

interface FormProps {
  control: Control<any>;
  setValue: UseFormSetValue<any>;
}

export default function Form({ control, setValue }: FormProps) {
  return (
    <FormTable noForm>
      <FormRowController
        control={control}
        fields={[
          {
            name: "userEmail",
            label: "사용자 ID",
            children: <FormInput disabled />,
          },
          {
            name: "userName",
            label: "성명",
            children: <FormInput disabled />,
          },
        ]}
      />
      <FormRowController
        control={control}
        fields={[
          {
            name: "failPossibleCycle",
            label: "로그인 실패 가능 횟수",
            children: <FormInput type="number" />,
          },
          {
            name: "pwChangeCycle",
            label: "비밀번호 변경주기(일)",
            children: <FormInput type="number" />,
          },
        ]}
      />
      <FormRowController
        control={control}
        fields={[
          {
            name: "isUsed",
            label: "사용여부",
            children: (
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="true">사용</option>
                <option value="false">미사용</option>
              </select>
            ),
          },
        ]}
      />
    </FormTable>
  );
}
