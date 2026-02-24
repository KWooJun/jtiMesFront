"use client";

import { Control, Controller } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import { formatBusinessNumber, formatPhoneNumber } from "@/libs/formatter";
import MySelect from "@/components/ui/input/mySelect";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";

interface FormProps {
    control: Control<any>;
}

export default function Form({ control }: FormProps) {
    const { data: customerNames, isLoading } = useSWR<string[]>(
        "/api/master-data/product/customer-name",
        fetcher.get
    );

    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "customer_name",
                        label: "업체명",
                        children: (
                            <Controller
                                name="customer_name"
                                control={control}
                                render={({ field }) => (
                                    <MySelect
                                        {...field}
                                        size="small"
                                        disabled={isLoading}
                                        options={[
                                            {
                                                label: isLoading ? "로딩중..." : "업체명을 선택하세요",
                                                value: ""
                                            },
                                            ...(customerNames || []).map((name) => ({
                                                label: name,
                                                value: name,
                                            })),
                                        ]}
                                    />
                                )}
                            />
                        ),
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