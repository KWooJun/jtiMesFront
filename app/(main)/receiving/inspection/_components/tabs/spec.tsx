"use client";

import SimpleTable from "@/components/ui/simpleTable";
import useSWR from "swr";
import { usePage } from "../../context";
import { fetcher } from "@/libs/fetcher";
import { SpecType } from "../../types";
import { useState, useCallback, useEffect } from "react";
import { useAlert } from "@/hooks/useAlert";
import MyButton from "@/components/ui/myButton";

export default function Spec() {
  const { selectedRow } = usePage();
  const { showSuccess, showError, showConfirm } = useAlert();
  const [editData, setEditData] = useState<SpecType | null>(null);

  const { data, isLoading, mutate } = useSWR<SpecType[]>(
      selectedRow ? `/api/receiving/inspection/spec?id=${selectedRow.id}` : null,
      fetcher.get,
  );

  // 데이터 로드 시 editData 초기화
  useEffect(() => {
    if (data && data.length > 0) {
      setEditData(data[0]);
    } else {
      setEditData({
        tester: "",
        temperature: 0,
        humidity: 0,
        manufacturingDate: 0,
        manufacturingCompany: "",
        serialNumber: "",
        ratedCapacity: 0,
        ratedBattle: 0,
        ratedVoltage: 0,
        insulationGrade: "",
      });
    }
  }, [data]);

  const handleInputChange = (field: keyof SpecType, value: any) => {
    setEditData(prev => prev ? { ...prev, [field]: value } : null);
  };

  const handleSave = useCallback(async () => {
    if (!selectedRow?.id) {
      showError("입고 정보를 먼저 선택해주세요.");
      return;
    }

    if (!editData) {
      showError("저장할 데이터가 없습니다.");
      return;
    }

    try {
      const payload: any = {
        storeId: Number(selectedRow.id),
        tester: editData.tester || "",
        temperature: Number(editData.temperature) || 0,
        humidity: Number(editData.humidity) || 0,
      };

      // id가 있으면 추가 (업데이트)
      if (data && data.length > 0 && data[0].id) {
        payload.id = Number(data[0].id);
      }

      await fetcher.post("/api/receiving/inspection/spec", payload);
      showSuccess("제품 사양이 저장되었습니다.");
      await mutate();
    } catch (error) {
      console.error("저장 에러:", error);
      showError("제품 사양 저장에 실패했습니다.");
    }
  }, [selectedRow, editData, data, mutate, showSuccess, showError]);

  const handleDelete = useCallback(async () => {
    if (!data || data.length === 0 || !data[0].id) {
      showError("삭제할 데이터가 없습니다.");
      return;
    }

    try {
      const confirm = await showConfirm("제품 사양을 삭제하시겠습니까?");
      if (!confirm.isConfirmed) return;

      await fetcher.delete(`/api/receiving/inspection/spec/${data[0].id}`);
      showSuccess("제품 사양이 삭제되었습니다.");
      await mutate();
    } catch (error) {
      console.error("삭제 에러:", error);
      showError("제품 사양 삭제에 실패했습니다.");
    }
  }, [data, mutate, showSuccess, showError, showConfirm]);

  const displayData = editData ? [editData] : [];

  const columns = [
    {
      accessorKey: "tester",
      header: "시험자",
      cell: (row: any) => (
          <input
              type="text"
              value={row?.tester || ""}
              onChange={(e) => handleInputChange("tester", e.target.value)}
              className="w-full px-2 py-1 border border-gray-300 rounded"
          />
      ),
    },
    {
      accessorKey: "temperature",
      header: "온도",
      cell: (row: any) => (
          <input
              type="number"
              value={row?.temperature || 0}
              onChange={(e) => handleInputChange("temperature", e.target.value)}
              className="w-full px-2 py-1 border border-gray-300 rounded"
          />
      ),
    },
    {
      accessorKey: "humidity",
      header: "습도",
      cell: (row: any) => (
          <input
              type="number"
              value={row?.humidity || 0}
              onChange={(e) => handleInputChange("humidity", e.target.value)}
              className="w-full px-2 py-1 border border-gray-300 rounded"
          />
      ),
    },
    { accessorKey: "manufacturingDate", header: "제조연도" },
    { accessorKey: "manufacturingCompany", header: "제작사" },
    { accessorKey: "serialNumber", header: "일련번호" },
    { accessorKey: "ratedCapacity", header: "정격용량" },
    { accessorKey: "ratedBattle", header: "정격전압" },
    { accessorKey: "ratedVoltage", header: "정격전류" },
    { accessorKey: "insulationGrade", header: "절연등급" },
  ];

  return (
      <div>
        <div className="flex justify-end gap-2 mb-2">
          <MyButton onClick={handleSave}>
            저장
          </MyButton>
          <MyButton
              variant="danger"
              onClick={handleDelete}
              disabled={!data || data.length === 0}
          >
            삭제
          </MyButton>
        </div>
        <SimpleTable columns={columns} data={displayData} />
      </div>
  );
}