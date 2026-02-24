"use client";

import SimpleTable from "@/components/ui/simpleTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import { usePage } from "../../../context";
import { ElectricType } from "../../../types";
import { useEffect, useState, useCallback, useMemo } from "react";
import MySelect from "@/components/ui/input/mySelect";
import { useAlert } from "@/hooks/useAlert";
import { useElectricSave } from "./electricWrapper";

interface CodeOption {
  id: number;
  code: string;
  codeName: string;
}

const TEST_RESULT_OPTIONS = [
  { label: "GOOD 양호", value: "GOOD 양호" },
  { label: "FAIL 불량", value: "FAIL 불량" },
];

const DEFAULT_FORM_DATA: ElectricType[] = [
  { order: 1, result: 0, testMethod: "", allowableLimit: "", testResult: "", storeId: 0 },
  { order: 2, result: 0, testMethod: "", allowableLimit: "", testResult: "", storeId: 0 },
];

export default function Electric() {
  const { selectedRow } = usePage();
  const { showError } = useAlert();
  const { registerSave, registerMutate } = useElectricSave();

  const { data, isLoading, mutate } = useSWR<ElectricType[]>(
      selectedRow
          ? `/api/receiving/inspection/electric?id=${selectedRow.id}`
          : null,
      fetcher.get,
  );

  const { data: testMethodData } = useSWR<CodeOption[]>(
      "/api/receiving/inspection/test-method",
      fetcher.get,
  );

  const { data: allowableLimitData } = useSWR<CodeOption[]>(
      "/api/receiving/inspection/allowable-limit",
      fetcher.get,
  );

  const filteredData = useMemo(() => {
    if (data && data.length > 0) {
      const filtered = data.filter(item => item.order === 1 || item.order === 2);
      if (filtered.length > 0) {
        return filtered;
      }
    }
    return DEFAULT_FORM_DATA;
  }, [data]);

  const [formData, setFormData] = useState<ElectricType[]>(DEFAULT_FORM_DATA);

  useEffect(() => {
    setFormData(filteredData);
  }, [filteredData]);

  useEffect(() => {
    if (selectedRow?.id) {
      mutate();
    }
  }, [selectedRow?.id, mutate]);

  const getHeaderByOrder = (order: number) => {
    switch (order) {
      case 1:
        return "절연저항";
      case 2:
        return "성극지수";
      default:
        return "항목";
    }
  };

  const handleChange = useCallback((order: number, field: keyof ElectricType, value: any) => {
    const actualValue = typeof value === 'object' && value?.target?.value
        ? value.target.value
        : value;

    setFormData(prev => prev.map(item =>
        item.order === order ? {
          ...item,
          [field]: field === 'result' ? (Number(actualValue) || 0) : actualValue
        } : item
    ));
  }, []);

  const handleSave = useCallback(async () => {
    if (!selectedRow?.id) {
      showError("입고 정보를 먼저 선택해주세요.");
      throw new Error("No selected row");
    }

    for (const item of formData) {
      const payload = {
        ...item,
        storeId: selectedRow.id,
        id: data?.find(d => d.order === item.order)?.id || null,
      };

      await fetcher.post("/api/receiving/inspection/electric", payload);
    }

    await mutate();
  }, [selectedRow, data, formData, mutate, showError]);

  useEffect(() => {
    registerSave("electric", handleSave);
    registerMutate("electric", async () => {
      await mutate();
    });
  }, [registerSave, registerMutate, handleSave, mutate]);

  const testMethodSelectOptions = useMemo(() => {
    if (!testMethodData) return [];
    return testMethodData.map(option => ({
      label: option.codeName,
      value: option.codeName,
    }));
  }, [testMethodData]);

  const allowableLimitSelectOptions = useMemo(() => {
    if (!allowableLimitData) return [];
    return allowableLimitData.map(option => ({
      label: option.codeName,
      value: option.codeName,
    }));
  }, [allowableLimitData]);

  const columns = [
    {
      accessorKey: "order",
      header: "항목",
      cell: (row: any) => getHeaderByOrder(row.order),
    },
    {
      accessorKey: "result",
      header: "측정값",
      cell: (row: any) => (
          <input
              type="number"
              step="0.01"
              value={row.result ?? 0}
              onChange={(e) => handleChange(row.order, "result", e.target.value)}
              className="w-full px-2 py-1 focus:outline-none bg-transparent border border-gray-300 rounded"
          />
      ),
    },
    {
      accessorKey: "testMethod",
      header: "시험방법",
      cell: (row: any) => (
          <div className="w-full border border-gray-300 rounded">
            <MySelect
                value={row.testMethod || ""}
                onChange={(value) => {
                  const actualValue = typeof value === 'object' && value?.target?.value
                      ? value.target.value
                      : value;
                  handleChange(row.order, "testMethod", actualValue);
                }}
                options={testMethodSelectOptions}
                placeholder="선택"
            />
          </div>
      ),
    },
    {
      accessorKey: "allowableLimit",
      header: "허용한도",
      cell: (row: any) => (
          <div className="w-full border border-gray-300 rounded">
            <MySelect
                value={row.allowableLimit || ""}
                onChange={(value) => {
                  const actualValue = typeof value === 'object' && value?.target?.value
                      ? value.target.value
                      : value;
                  handleChange(row.order, "allowableLimit", actualValue);
                }}
                options={allowableLimitSelectOptions}
                placeholder="선택"
            />
          </div>
      ),
    },
    {
      accessorKey: "testResult",
      header: "시험결과",
      cell: (row: any) => (
          <div className="w-full border border-gray-300 rounded">
            <MySelect
                value={row.testResult || ""}
                onChange={(value) => {
                  const actualValue = typeof value === 'object' && value?.target?.value
                      ? value.target.value
                      : value;
                  handleChange(row.order, "testResult", actualValue);
                }}
                options={TEST_RESULT_OPTIONS}
                placeholder="선택"
            />
          </div>
      ),
    },
  ];

  return (
      <div>
        <SimpleTable columns={columns} data={formData} />
      </div>
  );
}