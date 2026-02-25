"use client";

import SimpleTable from "@/components/ui/simpleTable";
import useSWR from "swr";
import { usePage } from "../../context";
import { fetcher } from "@/libs/fetcher";
import { VisualType } from "../../types";
import MySelect from "@/components/ui/input/mySelect";
import { useAlert } from "@/hooks/useAlert";
import { useState, useCallback, useEffect } from "react";
import MyButton from "@/components/ui/myButton";

const TEST_RESULT_OPTIONS = [
  { label: "GOOD (양호)", value: "GOOD (양호)" },
  { label: "Corrosion (부식)", value: "Corrosion (부식)" },
  { label: "Fail (불량)", value: "Fail (불량)" },
];

export default function Visual() {
  const { selectedRow } = usePage();
  const { showSuccess, showError, showConfirm } = useAlert();
  const [localData, setLocalData] = useState<Record<number, string>>({});

  const { data, isLoading, mutate } = useSWR<VisualType[]>(
      selectedRow
          ? `/api/receiving/inspection/visual?id=${selectedRow.id}`
          : null,
      fetcher.get,
  );

  // 데이터가 변경되면 로컬 상태 초기화
  useEffect(() => {
    setLocalData({});
  }, [selectedRow?.id]);

  const handleChange = useCallback(async (order: number, valueOrEvent: any) => {
    if (!selectedRow?.id) {
      showError("입고 정보를 먼저 선택해주세요.");
      return;
    }

    // 이벤트 객체인 경우 value 추출, 아니면 그대로 사용
    const value = typeof valueOrEvent === 'object' && valueOrEvent?.target?.value
        ? valueOrEvent.target.value
        : valueOrEvent;

    setLocalData(prev => ({ ...prev, [order]: value }));

    try {
      const existingItem = data?.find((item) => item.order === order);

      const payload: any = {
        testResult: value,
        storeId: Number(selectedRow.id),
        order: Number(order),
      };

      if (existingItem?.id) {
        payload.id = Number(existingItem.id);
      }

      await fetcher.post("/api/receiving/inspection/visual", payload);
      showSuccess("검사 결과가 저장되었습니다.");
      await mutate();

      setLocalData(prev => {
        const newData = { ...prev };
        delete newData[order];
        return newData;
      });
    } catch (error) {
      console.error("에러:", error);
      showError("검사 결과 저장에 실패했습니다.");
      setLocalData(prev => {
        const newData = { ...prev };
        delete newData[order];
        return newData;
      });
    }
  }, [selectedRow, data, mutate, showSuccess, showError]);

  const handleDeleteAll = useCallback(async () => {
    if (!data || data.length === 0) {
      showError("삭제할 검사 결과가 없습니다.");
      return;
    }

    try {
      const confirm = await showConfirm("모든 육안검사 결과를 삭제하시겠습니까?");
      if (!confirm.isConfirmed) return;

      // 모든 데이터 삭제
      await Promise.all(
          data.map((item) =>
              fetcher.delete(`/api/receiving/inspection/visual/${item.id}`)
          )
      );

      showSuccess("모든 검사 결과가 삭제되었습니다.");
      await mutate();
      setLocalData({});
    } catch (error) {
      console.error("삭제 에러:", error);
      showError("검사 결과 삭제에 실패했습니다.");
    }
  }, [data, mutate, showSuccess, showError, showConfirm]);

  // 데이터 병합 (로컬 데이터 우선, 없으면 서버 데이터)
  const getValue = useCallback((order: number) => {
    if (localData[order] !== undefined) {
      return localData[order];
    }
    const serverValue = data?.find((item) => item.order === order)?.testResult;
    return serverValue || "";
  }, [data, localData]);

  const transformedData = [
    {
      order0: getValue(0),
      order1: getValue(1),
      order2: getValue(2),
      order3: getValue(3),
      order4: getValue(4),
      order5: getValue(5),
      order6: getValue(6),
      order7: getValue(7),
      order8: getValue(8),
      order9: getValue(9),
      order10: getValue(10),
      order11: getValue(11),
    },
  ];

  const columns = [
    {
      header: "고정자 STATOR",
      columns: [
        {
          accessorKey: "order0",
          header: "외관 상태\nFrame exterior",
          cell: (row: any) => (
              <MySelect
                  value={row?.order0 || ""}
                  onChange={(value) => handleChange(0, value)}
                  options={TEST_RESULT_OPTIONS}
                  placeholder="선택"
              />
          ),
        },
        {
          accessorKey: "order1",
          header: "고정볼트 상태 및 아이마킹\nPole bolt & Base bolt\n(Eye marking)",
          cell: (row: any) => (
              <MySelect
                  value={row?.order1 || ""}
                  onChange={(value) => handleChange(1, value)}
                  options={TEST_RESULT_OPTIONS}
                  placeholder="선택"
              />
          ),
        },
        {
          accessorKey: "order2",
          header: "철심 상태\nField Interpole Core",
          cell: (row: any) => (
              <MySelect
                  value={row?.order2 || ""}
                  onChange={(value) => handleChange(2, value)}
                  options={TEST_RESULT_OPTIONS}
                  placeholder="선택"
              />
          ),
        },
        {
          accessorKey: "order3",
          header: "권선 절연물 상태\nCoil insulation",
          cell: (row: any) => (
              <MySelect
                  value={row?.order3 || ""}
                  onChange={(value) => handleChange(3, value)}
                  options={TEST_RESULT_OPTIONS}
                  placeholder="선택"
              />
          ),
        },
      ],
    },
    {
      header: "회전자 ROTOR",
      columns: [
        {
          accessorKey: "order4",
          header: "외관 상태\nRotor exterior",
          cell: (row: any) => (
              <MySelect
                  value={row?.order4 || ""}
                  onChange={(value) => handleChange(4, value)}
                  options={TEST_RESULT_OPTIONS}
                  placeholder="선택"
              />
          ),
        },
        {
          accessorKey: "order5",
          header: "단락환 상태\nBar end Ring",
          cell: (row: any) => (
              <MySelect
                  value={row?.order5 || ""}
                  onChange={(value) => handleChange(5, value)}
                  options={TEST_RESULT_OPTIONS}
                  placeholder="선택"
              />
          ),
        },
        {
          accessorKey: "order6",
          header: "철심 상태\nRotor Core",
          cell: (row: any) => (
              <MySelect
                  value={row?.order6 || ""}
                  onChange={(value) => handleChange(6, value)}
                  options={TEST_RESULT_OPTIONS}
                  placeholder="선택"
              />
          ),
        },
        {
          accessorKey: "order7",
          header: "무게추 상태\nWeight Ring",
          cell: (row: any) => (
              <MySelect
                  value={row?.order7 || ""}
                  onChange={(value) => handleChange(7, value)}
                  options={TEST_RESULT_OPTIONS}
                  placeholder="선택"
              />
          ),
        },
        {
          accessorKey: "order8",
          header: "축 상태\nShaft surface",
          cell: (row: any) => (
              <MySelect
                  value={row?.order8 || ""}
                  onChange={(value) => handleChange(8, value)}
                  options={TEST_RESULT_OPTIONS}
                  placeholder="선택"
              />
          ),
        },
      ],
    },
    {
      header: "부품 PARTS",
      columns: [
        {
          accessorKey: "order9",
          header: "하우징 커버 등 체결부품\nHousing / Cover",
          cell: (row: any) => (
              <MySelect
                  value={row?.order9 || ""}
                  onChange={(value) => handleChange(9, value)}
                  options={TEST_RESULT_OPTIONS}
                  placeholder="선택"
              />
          ),
        },
        {
          accessorKey: "order10",
          header: "임펠러\nImpeller / Fan",
          cell: (row: any) => (
              <MySelect
                  value={row?.order10 || ""}
                  onChange={(value) => handleChange(10, value)}
                  options={TEST_RESULT_OPTIONS}
                  placeholder="선택"
              />
          ),
        },
        {
          accessorKey: "order11",
          header: "통풍관\nCasing",
          cell: (row: any) => (
              <MySelect
                  value={row?.order11 || ""}
                  onChange={(value) => handleChange(11, value)}
                  options={TEST_RESULT_OPTIONS}
                  placeholder="선택"
              />
          ),
        },
      ],
    },
  ];

  return (
      <div>
        <div className="flex justify-end mb-2">
          <MyButton
              variant="danger"
              onClick={handleDeleteAll}
              disabled={!data || data.length === 0}
          >
            전체 삭제
          </MyButton>
        </div>
        <div className="overflow-x-auto">
          <SimpleTable columns={columns} data={transformedData} />
        </div>
      </div>
  );
}