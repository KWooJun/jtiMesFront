interface Column {
  accessorKey?: string;
  header: string;
  columns?: Column[]; // 서브 컬럼 지원
  cell?: (row: any) => React.ReactNode; // 커스텀 셀 렌더링
}

interface SimpleTableProps {
  columns: Column[];
  data: any[];
}

export default function SimpleTable({
  columns = [],
  data = [],
}: SimpleTableProps) {
  // 모든 리프 컬럼을 평탄화하여 수집
  const getLeafColumns = (cols: Column[]): Column[] => {
    return cols.flatMap((col) =>
      col.columns ? getLeafColumns(col.columns) : [col],
    );
  };

  // 최대 헤더 깊이 계산
  const getMaxDepth = (cols: Column[], depth = 1): number => {
    const childDepths = cols
      .filter((col) => col.columns)
      .map((col) => getMaxDepth(col.columns!, depth + 1));
    return childDepths.length > 0 ? Math.max(...childDepths) : depth;
  };

  // 각 헤더 행별로 렌더링할 셀 생성
  const renderHeaderRows = () => {
    const maxDepth = getMaxDepth(columns);
    const rows: React.ReactElement[][] = Array.from(
      { length: maxDepth },
      () => [],
    );

    const processColumn = (col: Column, depth: number, index: number, parentKey = "") => {
      const uniqueKey = parentKey ? `${parentKey}-${index}` : `${depth}-${index}`;

      if (col.columns) {
        const colSpan = getLeafColumns([col]).length;
        rows[depth].push(
            <th
                key={uniqueKey}
                colSpan={colSpan}
                className="border border-gray-300 px-2 py-1 bg-blue-100 text-center text-xs whitespace-pre-line font-normal"
            >
              {col.header}
            </th>,
        );
        col.columns.forEach((subCol, subIndex) =>
            processColumn(subCol, depth + 1, subIndex, uniqueKey),
        );
      } else {
        const rowSpan = maxDepth - depth;
        rows[depth].push(
            <th
                key={uniqueKey}
                rowSpan={rowSpan}
                className="border border-gray-300 px-2 py-1 bg-blue-100 text-center text-xs whitespace-pre-line font-normal"
            >
              {col.header}
            </th>,
        );
      }
    };

    columns.forEach((col, index) => processColumn(col, 0, index));
    return rows.map((cells, rowIndex) => <tr key={rowIndex}>{cells}</tr>);
  };

  const leafColumns = getLeafColumns(columns);

  if (data.length === 0)
    return (
      <span className="w-full flex justify-center items-center text-gray-500 font-bold">
        데이터가 없습니다.
      </span>
    );

  return (
    <table className="w-full border-collapse text-xs">
      <thead>{renderHeaderRows()}</thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {leafColumns.map((column, colIndex) => (
              <td
                key={`${rowIndex}-${colIndex}`}
                className="border border-gray-300 px-2 py-1 text-center"
              >
                {column.cell
                  ? column.cell(row)
                  : column.accessorKey
                    ? row[column.accessorKey]
                    : ""}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
