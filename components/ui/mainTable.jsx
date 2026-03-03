"use client";

import {
  getCoreRowModel,
  getExpandedRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getGroupedRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TableHeader } from "./table/tableHeader";
import { TableBody } from "./table/tableBody";
import { getEmptyRowColumnCount } from "./table/tableUtils";

/**
 * @typedef {Object} MainTableProps
 * @property {any[]} [data]
 * @property {any[]} [columns]
 * @property {Function} [onRowClick]
 * @property {number} [pageSize]
 * @property {any} [selectedRowId]
 * @property {boolean} [isAdd]
 * @property {Object} [filters]
 * @property {Function} [onFacetedValues]
 * @property {string[]} [groupBy]
 * @property {boolean} [showSummary]
 * @property {Object} [summaryCalculations]
 * @property {boolean} [showGroupSummary]
 * @property {Object} [columnVisibility]
 * @property {Function} [onColumnVisibilityChange]
 * @property {Function} [renderSubComponent]
 * @property {Object} [expandedRows]
 * @property {boolean} [enableInfiniteScroll]
 * @property {Function} [onLoadMore]
 * @property {boolean} [hasMore]
 * @property {number} [infiniteScrollOffset]
 * @property {boolean} [enableVirtualization]
 * @property {any[]} [subColumns]
 * @property {string} [subDataKey]
 * @property {Function} [subSummaryFn]
 * @property {string} [className]
 */

/**
 * @param {MainTableProps} props
 */
export default function MainTable({

    fitDataRows = false,
  data = [],
  columns = [],
  onRowClick,
    onRowDoubleClick,
  pageSize = 30,
  selectedRowId = null,
  isAdd = false,
  filters = {},
  onFacetedValues,
  groupBy = [], // 그룹핑할 컬럼 ID 배열
  showSummary = false, // 합계 행 표시 여부
  summaryCalculations = {}, // 합계 계산 함수들
  showGroupSummary = false, // 그룹별 소계 표시 여부
  columnVisibility = {}, // 컬럼 표시/숨김 상태
  onColumnVisibilityChange, // 컬럼 표시/숨김 변경 핸들러
  renderSubComponent, // 확장 행 렌더링 함수
  expandedRows = {}, // 확장된 행들의 ID 맵
  enableInfiniteScroll = false, // 무한 스크롤 사용 여부
  onLoadMore, // 무한 스크롤 콜백 (lastId) => void
  hasMore = true, // 더 불러올 데이터가 있는지 여부
  infiniteScrollOffset = 10, // 마지막에서 몇 번째 행에서 로드할지 (기본 10)
  enableVirtualization = false, // 가상화 활성화 옵션
  subColumns, // 서브 테이블 컬럼 정의
  subDataKey, // 서브 데이터를 가져올 row의 키 (예: 'details')
  subSummaryFn, // 서브 테이블 소계 계산 함수 (data, row) => summary object
}) {
  const tableRef = useRef(null);
  const triggerRowRef = useRef(null);
  const tableContainerRef = useRef(null);

  useEffect(() => {
    if (isAdd && tableRef.current) {
      tableRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [isAdd]);

  // 무한 스크롤 처리
  const isLoadingRef = useRef(false);

  useEffect(() => {
    if (!enableInfiniteScroll || !hasMore || !onLoadMore) return;

    const container = tableContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (isLoadingRef.current) return;

      const { scrollTop, scrollHeight, clientHeight } = container;
      const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;

      // 스크롤이 80% 이상 진행되면 다음 데이터 로드
      if (scrollPercentage > 0.8) {
        isLoadingRef.current = true;
        onLoadMore();
      }
    };

    // 가상화 사용 시: Intersection Observer 대신 스크롤 이벤트
    // 가상화 미사용 시: Intersection Observer 사용
    if (enableVirtualization) {
      container.addEventListener("scroll", handleScroll);
      return () => container.removeEventListener("scroll", handleScroll);
    } else if (triggerRowRef.current) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !isLoadingRef.current) {
            isLoadingRef.current = true;
            onLoadMore();
          }
        },
        {
          root: container,
          threshold: 0.1,
          rootMargin: "100px",
        },
      );

      observer.observe(triggerRowRef.current);
      return () => observer.disconnect();
    }
  }, [
    enableInfiniteScroll,
    hasMore,
    onLoadMore,
    enableVirtualization,
    data.length,
  ]);

  // 데이터 로드 완료 시 isLoadingRef 리셋
  useEffect(() => {
    isLoadingRef.current = false;
  }, [data.length]);

  // 그룹핑 상태 관리
  const [grouping, setGrouping] = useState(groupBy);
  const [expanded, setExpanded] = useState({});

  // 정렬 상태 관리
  const [sorting, setSorting] = useState([]);

  // 컬럼 리사이징 상태 관리
  const [columnSizing, setColumnSizing] = useState({});

  // meta.hidden을 기반으로 초기 columnVisibility 생성
  const initialColumnVisibility = useMemo(() => {
    const visibility = { ...columnVisibility };
    columns.forEach((column) => {
      if (column.meta?.hidden && visibility[column.accessorKey] === undefined) {
        visibility[column.accessorKey] = false;
      }
    });
    return visibility;
  }, [columns, columnVisibility]);

  // 컬럼 필터 생성
  const columnFilters = useMemo(
    () =>
      Object.entries(filters || {})
        .filter(
          ([_, value]) => value !== undefined && value !== null && value !== "",
        )
        .map(([key, value]) => ({ id: key, value })),
    [filters],
  );

  const hasFilters = Object.keys(filters || {}).length > 0;
  const isFilterable = hasFilters || onFacetedValues;

  const filterFns = {
    faceted: (row, columnId, value) => {
      return value.includes(row.getValue(columnId));
    },
    includesString: (row, columnId, value) => {
      const cellValue = row.getValue(columnId);
      return cellValue?.toString().toLowerCase().includes(value.toLowerCase());
    },
    period: (row, columnId, value) => {
      if (!value || typeof value !== "object") return true;
      const cellValue = row.getValue(columnId);
      if (!cellValue) return false;

      const cellDate = new Date(cellValue);
      const { startDate, endDate } = value;

      if (startDate && !endDate) return cellDate >= new Date(startDate);
      if (!startDate && endDate) return cellDate <= new Date(endDate);
      if (startDate && endDate)
        return cellDate >= new Date(startDate) && cellDate <= new Date(endDate);
      return true;
    },
  };

  // Faceted values 계산 함수
  const calculateFacetedValues = useMemo(() => {
    return (table, columns) => {
      if (!table || !columns) return {};

      const facetedValues = {};
      columns.forEach((column) => {
        if (column.accessorKey && column.filterFn === "faceted") {
          try {
            const tableColumn = table.getColumn(column.accessorKey);
            if (tableColumn) {
              const values = tableColumn.getFacetedUniqueValues();
              if (values) {
                facetedValues[column.accessorKey] = Array.from(values.keys())
                  .filter(
                    (value) =>
                      value !== null && value !== undefined && value !== "",
                  )
                  .sort();
              }
            }
          } catch (error) {
            console.error(
              `Error getting faceted values for ${column.accessorKey}:`,
              error,
            );
          }
        }
      });
      return facetedValues;
    };
  }, []);

  const [globalFilter, setGlobalFilter] = useState("");

  // 컬럼에 기본 size 설정 (중첩된 그룹 컬럼도 처리)
  const columnsWithDefaults = useMemo(() => {
    const processColumn = (col) => {
      const processed = {
        ...col,
        size: col.size || (col.meta?.width ? parseInt(col.meta.width) : 150),
        minSize:
          col.minSize ||
          (col.meta?.minWidth ? parseInt(col.meta.minWidth) : 40),
        maxSize:
          col.maxSize ||
          (col.meta?.maxWidth ? parseInt(col.meta.maxWidth) : 500),
        // cell이 없으면 기본값으로 null/공백 → "-" 처리
        cell:
          col.cell ??
          ((info) => {
            const val = info.getValue();
            return val == null || val === "" ? "-" : val;
          }),
      };

      if (col.columns) {
        processed.columns = col.columns.map(processColumn);
      }

      return processed;
    };

    return columns.map(processColumn);
  }, [columns]);

  // 테이블 인스턴스 생성
  const table = useReactTable({
    data: data || [],
    columns: columnsWithDefaults,
    filterFns,
    autoResetPageIndex: false, // 이 줄 추가
    state: {
      grouping,
      expanded: true,
      sorting,
      columnVisibility: initialColumnVisibility,
      columnSizing,
      ...(isFilterable && { columnFilters: columnFilters }),
      ...(isFilterable && { globalFilter }),
    },
    onColumnVisibilityChange,
    //리사이즈 관련
    columnResizeMode: "onChange",
    columnResizeDirection: "ltr",
    enableColumnResizing: true,
    onColumnSizingChange: setColumnSizing,
    onGroupingChange: setGrouping,
    onExpandedChange: setExpanded,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    // 그룹핑 관련 Row Models
    getGroupedRowModel: getGroupedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    // 필터링 관련 Row Models
    ...(isFilterable && {
      onGlobalFilterChange: setGlobalFilter,
      getFilteredRowModel: getFilteredRowModel(),
      getFacetedRowModel: getFacetedRowModel(),
      getFacetedUniqueValues: getFacetedUniqueValues(),
    }),
    // 그룹핑 설정
    groupedColumnMode: "reorder", // 그룹 컬럼을 앞으로 이동
    enableGrouping: true,
  });

  // Faceted values 처리 - 의존성 최적화
  useEffect(() => {
    if (!onFacetedValues || !table || !columns.length) return;

    // 데이터가 변경될 때만 faceted values 재계산
    const timer = setTimeout(() => {
      try {
        const facetedValues = calculateFacetedValues(table, columns);
        onFacetedValues(facetedValues);
      } catch (error) {
        console.error("Error calculating faceted values:", error);
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [data?.length, table.getRowModel().rows.length]);

  // 빈 행을 렌더링할 때 사용할 컬럼 수
  const emptyRowColumnCount = getEmptyRowColumnCount(table, columns);

  // 가상화 설정
  const rows = table.getRowModel().rows;

  // 각 행의 실제 높이 계산 (메인 행 + 확장된 서브 행)
  const getRowHeight = useCallback(
    (index) => {
      const row = rows[index];
      if (!row) return 25;

      let height = 25; // 메인 행 높이

      // 확장된 서브 행이 있으면 높이 추가
      const rowId = row.original.pjtPjtId || row.original.id;
      if (subDataKey && expandedRows[rowId]) {
        const subData = row.original[subDataKey];
        if (subData?.length > 0) {
          // 서브 데이터 행 높이 + 소계 행 높이
          const subRowCount = subData.length + (subSummaryFn ? 1 : 0);
          height += subRowCount * 25;
        }
      }

      return height;
    },
    [rows, expandedRows, subDataKey, subSummaryFn],
  );

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => tableContainerRef.current,
    estimateSize: getRowHeight,
    overscan: 5,
    enabled: enableVirtualization,
  });

  // 확장 행이 변경될 때마다 virtualizer 측정 업데이트
  const prevExpandedRowsRef = useRef(expandedRows);
  useEffect(() => {
    if (enableVirtualization && prevExpandedRowsRef.current !== expandedRows) {
      prevExpandedRowsRef.current = expandedRows;
      requestAnimationFrame(() => {
        rowVirtualizer.measure();
      });
    }
  });

  const virtualRows = enableVirtualization
    ? rowVirtualizer.getVirtualItems()
    : [];
  const totalSize = enableVirtualization ? rowVirtualizer.getTotalSize() : 0;

  const paddingTop =
    enableVirtualization && virtualRows.length > 0
      ? virtualRows[0]?.start || 0
      : 0;
  const paddingBottom =
    enableVirtualization && virtualRows.length > 0
      ? totalSize - (virtualRows[virtualRows.length - 1]?.end || 0)
      : 0;

  return (
    <>
      <div
          ref={tableContainerRef}
          className="w-full overflow-x-auto overflow-y-auto text-gray-800 rounded-lg rounded-tr-sm drop-shadow-sm transition-all duration-300 ease-in-out"
          style={{ maxHeight: fitDataRows
                ? undefined
                : `${32.5 + 25 * pageSize + 1}px`
          }}
      >
        <table
          className="border-separate border-spacing-0 z-20"
          ref={tableRef}
          style={{ width: `max(100%, ${table.getCenterTotalSize()}px)` }}
        >
          <TableHeader table={table} />
          <TableBody
            table={table}
            isAdd={isAdd}
            selectedRowId={selectedRowId}
            onRowClick={onRowClick}
            onRowDoubleClick={onRowDoubleClick}
            emptyRowColumnCount={emptyRowColumnCount}
            pageSize={fitDataRows ? (data.length || 0) : pageSize}
            showSummary={showSummary}
            summaryCalculations={summaryCalculations}
            showGroupSummary={showGroupSummary}
            renderSubComponent={renderSubComponent}
            expandedRows={expandedRows}
            triggerRowRef={enableInfiniteScroll ? triggerRowRef : null}
            infiniteScrollOffset={infiniteScrollOffset}
            enableVirtualization={enableVirtualization}
            virtualRows={virtualRows}
            paddingTop={paddingTop}
            paddingBottom={paddingBottom}
            columns={columns}
            subColumns={subColumns}
            subDataKey={subDataKey}
            subSummaryFn={subSummaryFn}
          />
        </table>
      </div>
    </>
  );
}
