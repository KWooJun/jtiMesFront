import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import { formatPhoneNumber } from "@/libs/formatter";
import { Control } from "react-hook-form";

interface Form2Props {
  control: Control<any>;
  index?: number;
}

export default function Form2({ control, index }: Form2Props) {
  const getFieldName = (fieldName: string) => {
    return index !== undefined ? `managers.${index}.${fieldName}` : fieldName;
  };

  return (
    <FormTable noForm>
      <FormRowController
        control={control}
        fields={[
          {
            name: getFieldName("name"),
            label: "이름",
            children: <FormInput />,
          },
          {
            name: getFieldName("position"),
            label: "직급",
            children: <FormInput />,
          },
          {
            name: getFieldName("department_name"),
            label: "부서명",
            children: <FormInput />,
          },
          {
            name: getFieldName("role"),
            label: "직무",
            children: <FormInput />,
          },
        ]}
      />
      <FormRowController
        control={control}
        fields={[
          {
            name: getFieldName("phone_number"),
            label: "연락처",
            children: <FormInput />,
            format: formatPhoneNumber,
          },
          {
            name: getFieldName("email"),
            label: "이메일",
            children: <FormInput />,
          },
        ]}
      />
    </FormTable>
  );
}
