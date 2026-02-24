"use client";

import useSWR from "swr";
import { usePage } from "../../../context";
import { SensorType } from "../../../types";
import { fetcher } from "@/libs/fetcher";
import SimpleTable from "@/components/ui/simpleTable";
import { useEffect, useMemo, useState, useCallback } from "react";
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

export default function Sensor({ order }: { order: number }) {
  const { selectedRow } = usePage();
  const { showError } = useAlert();
  const { registerSave, registerMutate } = useElectricSave();

  const { data, isLoading, mutate } = useSWR<SensorType[]>(
      selectedRow
          ? `/api/receiving/inspection/electric/sensor?id=${selectedRow.id}`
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

  useEffect(() => {
    if (selectedRow?.id) {
      mutate();
    }
  }, [selectedRow?.id, mutate]);

  const getHeader = (order: number) => {
    switch (order) {
      case 0:
        return "R.T.D";
      case 1:
        return "B.T.D";
      default:
        return "";
    }
  };

  const columnCount = order === 0 ? 10 : 2;

  const filteredData = useMemo(() => {
    return data?.filter((item) => item.order === order) || [];
  }, [data, order]);

  const initialFormData = useMemo(() => {
    if (filteredData.length > 0 && filteredData[0]?.resultList) {
      const backendData = filteredData[0];
      return {
        ...backendData,
        resultList: Array.from({ length: columnCount }, (_, i) => {
          const existingResult = backendData.resultList?.find((r: any) => r.order === i + 1);
          return existingResult || { order: i + 1, result: 0 };
        }),
      };
    }
    return {
      order: order,
      testMethod: "",
      allowableLimit: "",
      testResult: "",
      resultList: Array.from({ length: columnCount }, (_, i) => ({
        order: i + 1,
        result: 0,
      })),
    };
  }, [filteredData, order, columnCount]);

  const [formData, setFormData] = useState<any>({
    order: order,
    testMethod: "",
    allowableLimit: "",
    testResult: "",
    resultList: Array.from({ length: columnCount }, (_, i) => ({
      order: i + 1,
      result: 0,
    })),
  });

  useEffect(() => {
    setFormData(initialFormData);
  }, [initialFormData]);

  const handleChange = useCallback((field: string, value: any) => {
    const actualValue = typeof value === 'object' && value?.target?.value
        ? value.target.value
        : value;
    setFormData((prev: any) => ({ ...prev, [field]: actualValue }));
  }, []);

  const handleResultChange = useCallback((resultOrder: number, value: any) => {
    const actualValue = typeof value === 'object' && value?.target?.value
        ? value.target.value
        : value;

    setFormData((prev: any) => ({
      ...prev,
      resultList: prev.resultList.map((item: any) =>
          item.order === resultOrder ? { ...item, result: Number(actualValue) || 0 } : item
      ),
    }));
  }, []);

  const handleSave = useCallback(async () => {
    if (!selectedRow?.id) {
      showError("입고 정보를 먼저 선택해주세요.");
      throw new Error("No selected row");
    }

    const existingData = filteredData && filteredData.length > 0 ? filteredData[0] : null;

    console.log("existingData:", existingData);
    console.log("formData:", formData);

    const payload: any = {
      storeId: selectedRow.id,
      testMethod: formData.testMethod || "", // 빈 문자열로 처리
      allowableLimit: formData.allowableLimit || "", // 빈 문자열로 처리
      testResult: formData.testResult || "", // 빈 문자열로 처리
      order: formData.order,
      resultList: formData.resultList.map((item: any) => {
        const existingResult = existingData?.resultList?.find((r: any) => r.order === item.order);

        if (existingResult?.id) {
          return {
            id: existingResult.id,
            result: item.result,
            order: item.order,
          };
        } else {
          return {
            result: item.result,
            order: item.order,
          };
        }
      }),
    };

    // existingData가 있고 id가 있을 때만 multipleId 추가
    if (existingData?.id) {
      payload.multipleId = existingData.id;
    }

    console.log("저장 payload:", payload);

    await fetcher.post("/api/receiving/inspection/electric/sensor", payload);
    await mutate();
  }, [selectedRow, filteredData, formData, mutate, showError]);

  useEffect(() => {
    registerSave(`sensor-${order}`, handleSave);
    registerMutate(`sensor-${order}`, async () => {
      await mutate();
    });
  }, [registerSave, registerMutate, handleSave, mutate, order]);

  const displayData = useMemo(() => {
    return [formData];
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
    const headerName = getHeader(order);
    const resultColumns = Array.from({ length: columnCount }, (_, i) => ({
      accessorKey: `result_${i + 1}`,
      header: `${headerName} ${i + 1}`,
      cell: (row: any) => {
        const resultItem = row.resultList?.find((r: any) => r.order === i + 1);
        return (
            <input
                type="number"
                step="0.01"
                value={resultItem?.result ?? 0}
                onChange={(e) => handleResultChange(i + 1, e.target.value)}
                className="w-full px-2 py-1 focus:outline-none bg-transparent border border-gray-300 rounded"
            />
        );
      },
    }));

    return [
      {
        header: headerName,
        columns: resultColumns,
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
  }, [order, columnCount, formData, handleChange, handleResultChange, testMethodSelectOptions, allowableLimitSelectOptions]);

  return (
      <div>
        <SimpleTable columns={columns} data={displayData} />
      </div>
  );
}