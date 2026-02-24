"use client";

import SimpleTable from "@/components/ui/simpleTable";
import { usePage } from "../../../context";
import useSWR from "swr";
import { WindingType } from "../../../types";
import { fetcher } from "@/libs/fetcher";
import { useMemo, useEffect, useState, useCallback } from "react";
import MySelect from "@/components/ui/input/mySelect";
import { useAlert } from "@/hooks/useAlert";
import { useElectricSave } from "./electricWrapper";

const UNIT_OPTIONS = [
  { label: "Ω", value: "Ω" },
  { label: "mΩ", value: "mΩ" },
  { label: "kΩ", value: "kΩ" },
];

const WINDING_RESISTANCE_OPTIONS = [
  { label: "R-S", value: "R-S" },
  { label: "S-T", value: "S-T" },
  { label: "T-R", value: "T-R" },
  { label: "U-V", value: "U-V" },
  { label: "V-W", value: "V-W" },
  { label: "W-U", value: "W-U" },
];

const TEST_RESULT_OPTIONS = [
  { label: "GOOD 양호", value: "GOOD 양호" },
  { label: "FAIL 불량", value: "FAIL 불량" },
];

interface CodeOption {
  id: number;
  code: string;
  codeName: string;
}

const DEFAULT_FORM_DATA = {
  testMethod: "",
  allowableLimit: "",
  testResult: "",
  resultList: [
    { order: 1, result: 0, windingResistance: "R-S", unit: "Ω" },
    { order: 2, result: 0, windingResistance: "S-T", unit: "Ω" },
    { order: 3, result: 0, windingResistance: "T-R", unit: "Ω" },
  ],
};

export default function Winding() {
  const { selectedRow } = usePage();
  const { showError } = useAlert();
  const { registerSave, registerMutate } = useElectricSave();

  const { data, isLoading, mutate } = useSWR<WindingType>(
      selectedRow
          ? `/api/receiving/inspection/electric/winding?id=${selectedRow.id}`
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

  const initialFormData = useMemo(() => {
    if (data?.resultList && data.resultList.length > 0) {
      return {
        testMethod: data.testMethod || "",
        allowableLimit: data.allowableLimit || "",
        testResult: data.testResult || "",
        resultList: data.resultList.map(item => ({
          order: item.order,
          result: item.result || 0,
          windingResistance: item.windingResistance || "R-S",
          unit: item.unit || "Ω",
        })),
      };
    }
    return DEFAULT_FORM_DATA;
  }, [data]);

  const [formData, setFormData] = useState<any>(DEFAULT_FORM_DATA);

  useEffect(() => {
    setFormData(initialFormData);
  }, [initialFormData]);

  useEffect(() => {
    if (selectedRow?.id) {
      mutate();
    }
  }, [selectedRow?.id, mutate]);

  const handleChange = useCallback((field: string, value: any) => {
    const actualValue = typeof value === 'object' && value?.target?.value
        ? value.target.value
        : value;
    setFormData((prev: any) => ({ ...prev, [field]: actualValue }));
  }, []);

  const handleResultChange = useCallback((order: number, field: string, value: any) => {
    const actualValue = typeof value === 'object' && value?.target?.value
        ? value.target.value
        : value;

    setFormData((prev: any) => ({
      ...prev,
      resultList: prev.resultList.map((item: any) =>
          item.order === order ? {
            ...item,
            [field]: field === 'result' ? (Number(actualValue) || 0) : actualValue
          } : item
      ),
    }));
  }, []);

  const handleSave = useCallback(async () => {
    if (!selectedRow?.id) {
      showError("입고 정보를 먼저 선택해주세요.");
      throw new Error("No selected row");
    }

    const payload = {
      windingResistanceId: data?.id || null,
      storeId: selectedRow.id,
      testMethod: formData.testMethod,
      allowableLimit: formData.allowableLimit,
      testResult: formData.testResult,
      resultList: formData.resultList.map((item: any) => {
        const existingResult = data?.resultList?.find((r: any) => r.order === item.order);

        return {
          id: existingResult?.id || null,
          windingResistance: item.windingResistance,
          unit: item.unit,
          result: item.result,
          order: item.order,
        };
      }),
    };

    await fetcher.post("/api/receiving/inspection/electric/winding", payload);
    await mutate();
  }, [selectedRow, data, formData, mutate, showError]);

  useEffect(() => {
    registerSave("winding", handleSave);
    registerMutate("winding", async () => {
      await mutate();
    });
  }, [registerSave, registerMutate, handleSave, mutate]);

  const formattedData = useMemo(() => {
    const row: any = {
      testMethod: formData.testMethod,
      allowableLimit: formData.allowableLimit,
      testResult: formData.testResult,
    };
    formData.resultList.forEach((item: any) => {
      row[`result_${item.order}`] = item.result;
      row[`windingResistance_${item.order}`] = item.windingResistance;
      row[`unit_${item.order}`] = item.unit;
    });
    return [row];
  }, [formData]);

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

  const columns = useMemo(() => {
    return [
      {
        header: "권선저항",
        columns: formData.resultList.map((item: any, index: number) => ({
          accessorKey: `result_${item.order}`,
          header: () => (
              <div className="border border-gray-300 rounded">
                <MySelect
                    value={formData.resultList[index].windingResistance}
                    onChange={(value) => {
                      const actualValue = typeof value === 'object' && value?.target?.value
                          ? value.target.value
                          : value;
                      handleResultChange(item.order, "windingResistance", actualValue);
                    }}
                    options={WINDING_RESISTANCE_OPTIONS}
                    placeholder="선택"
                />
              </div>
          ),
          cell: (row: any) => {
            return (
                <div className="space-y-2">
                  <div className="w-full border border-gray-300 rounded">
                    <MySelect
                        value={formData.resultList[index].windingResistance}
                        onChange={(value) => {
                          const actualValue = typeof value === 'object' && value?.target?.value
                              ? value.target.value
                              : value;
                          handleResultChange(item.order, "windingResistance", actualValue);
                        }}
                        options={WINDING_RESISTANCE_OPTIONS}
                        placeholder="선택"
                    />
                  </div>
                  <div className="flex gap-1">
                    <input
                        type="number"
                        step="0.01"
                        value={formData.resultList[index].result || 0}
                        onChange={(e) => handleResultChange(item.order, "result", e.target.value)}
                        className="flex-1 px-2 py-1 focus:outline-none bg-transparent border border-gray-300 rounded"
                        placeholder="측정값"
                    />
                    <div style={{ width: '60px' }} className="border border-gray-300 rounded">
                      <MySelect
                          value={formData.resultList[index].unit}
                          onChange={(value) => {
                            const actualValue = typeof value === 'object' && value?.target?.value
                                ? value.target.value
                                : value;
                            handleResultChange(item.order, "unit", actualValue);
                          }}
                          options={UNIT_OPTIONS}
                          placeholder="단위"
                          size="small"
                      />
                    </div>
                  </div>
                </div>
            );
          },
        })),
      },
      {
        accessorKey: "testMethod",
        header: "시험방법",
        cell: (row: any) => (
            <div className="w-full border border-gray-300 rounded">
              <MySelect
                  value={formData.testMethod}
                  onChange={(value) => {
                    const actualValue = typeof value === 'object' && value?.target?.value
                        ? value.target.value
                        : value;
                    handleChange("testMethod", actualValue);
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
                  value={formData.allowableLimit}
                  onChange={(value) => {
                    const actualValue = typeof value === 'object' && value?.target?.value
                        ? value.target.value
                        : value;
                    handleChange("allowableLimit", actualValue);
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
                  value={formData.testResult}
                  onChange={(value) => {
                    const actualValue = typeof value === 'object' && value?.target?.value
                        ? value.target.value
                        : value;
                    handleChange("testResult", actualValue);
                  }}
                  options={TEST_RESULT_OPTIONS}
                  placeholder="선택"
              />
            </div>
        ),
      },
    ];
  }, [formData, handleChange, handleResultChange, testMethodSelectOptions, allowableLimitSelectOptions]);

  return (
      <div>
        <SimpleTable columns={columns} data={formattedData} />
      </div>
  );
}