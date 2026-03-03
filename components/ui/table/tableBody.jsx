import { flexRender } from "@tanstack/react-table";
import { Fragment } from "react";

export const TableBody = ({
                            table,
                            isAdd,
                            selectedRowId,
                            onRowClick,
                            onRowDoubleClick,
                            emptyRowColumnCount,
                            pageSize,
                            showSummary = false,
                            summaryCalculations = {},
                            showGroupSummary = false,
                            renderSubComponent,
                            expandedRows = {},
                            triggerRowRef = null,
                            infiniteScrollOffset = 10,
                            enableVirtualization = false,
                            virtualRows = [],
                            paddingTop = 0,
                            paddingBottom = 0,
                            columns = [],
                            subColumns,
                            subDataKey,
                            subSummaryFn,
                          }) => {
  const { rows } = table.getRowModel();
  const rowCount = rows.length + (isAdd ? 1 : 0);
  const emptyRowsCount =
      rowCount > 0 && rowCount < pageSize ? pageSize - rowCount : 0;

  const groupingColumnIds = table.getState().grouping || [];
  const visibleColumnCount = emptyRowColumnCount - groupingColumnIds.length;

  const calculateFixedLeft = (cells, currentCell) => {
    if (!currentCell.column.columnDef.meta?.fixed) return undefined;

    let leftPosition = 0;
    for (const cell of cells) {
      if (cell.id === currentCell.id) break;
      if (cell.column.columnDef.meta?.fixed === "left") {
        leftPosition += cell.column.getSize();
      }
    }
    return leftPosition;
  };

  const rowsToRender = enableVirtualization
      ? virtualRows
          .map((virtualRow) => ({
            row: rows[virtualRow.index],
            originalIndex: virtualRow.index,
          }))
          .filter((item) => item.row !== undefined)
      : rows.map((row, index) => ({ row, originalIndex: index }));

  return (
      <tbody className="bg-white text-xs">
      {isAdd && (
          <tr className="bg-orange-100  h-6.25">
            {Array.from({ length: visibleColumnCount }, (_, index) => (
                <td
                    key={`new-${index}`}
                    className="py-1 px-2 border-gray-200 last:border-r-0 border-b whitespace-nowrap overflow-hidden text-ellipsis"
                >
                  &nbsp;
                </td>
            ))}
          </tr>
      )}

      {enableVirtualization && paddingTop > 0 && (
          <tr>
            <td
                colSpan={emptyRowColumnCount}
                style={{ height: `${paddingTop}px` }}
            />
          </tr>
      )}

      {rowsToRender.length > 0 ? (
          rowsToRender.map((item, arrayIndex) => {
            const { row, originalIndex: rowIndex } = item;
            const isSelected =
                (selectedRowId !== null && row.original.id === selectedRowId) ||
                row.original.번호 === selectedRowId ||
                row.original.pjtPjtId === selectedRowId;

            const isTriggerRow = enableVirtualization
                ? triggerRowRef && arrayIndex === rowsToRender.length - 1
                : triggerRowRef && rowIndex === rows.length - infiniteScrollOffset;

            if (row.getIsGrouped()) {
              return (
                  <tr
                      key={row.id}
                      className="bg-blue-50 border-b border-blue-200 shadow-[inset_0_1px_2px_rgba(0,0,0,0.1)]"
                  >
                    <td
                        colSpan={emptyRowColumnCount}
                        className="py-1 px-2 font-semibold text-blue-800"
                    >
                      <div className="flex items-center gap-2">
                        <span>{row.getGroupingValue(row.groupingColumnId)}</span>
                      </div>
                    </td>
                  </tr>
              );
            }

            const isLastDataInGroup =
                showGroupSummary &&
                (rowIndex === rows.length - 1 ||
                    (rowIndex < rows.length - 1 &&
                        rows[rowIndex + 1].getIsGrouped()));

            let groupData = [];
            if (isLastDataInGroup) {
              for (let i = rowIndex; i >= 0; i--) {
                if (rows[i].getIsGrouped()) {
                  groupData = rows[i].subRows
                      .filter((subRow) => !subRow.getIsGrouped())
                      .map((subRow) => subRow.original);
                  break;
                }
              }
            }

            return (
                <Fragment key={row.id}>
                    <tr
                        ref={isTriggerRow ? triggerRowRef : null}
                        className={`border-b border-gray-200 ${
                            !isSelected ? "group hover:bg-gray-50" : ""
                        } transition-colors h-6.25
        ${onRowClick || onRowDoubleClick ? "cursor-pointer" : ""}
        ${isSelected ? "bg-orange-100" : ""}
        ${row.depth > 0 ? "bg-gray-25" : ""}
    `}
                        onClick={
                            onRowClick
                                ? () => {
                                    console.log("행선택", row.original);
                                    onRowClick(row.original);
                                }
                                : undefined
                        }
                        onDoubleClick={
                            onRowDoubleClick
                                ? () => onRowDoubleClick(row.original)
                                : undefined
                        }
                    >
                    {row
                        .getVisibleCells()
                        .filter((cell) => {
                          const columnId = cell.column.id;
                          const isGroupedColumn = table
                              .getState()
                              .grouping.includes(columnId);
                          return !isGroupedColumn;
                        })
                        .map((cell) => (
                            <td
                                key={cell.id}
                                className={`py-1 px-2 border-b border-gray-200 last:border-r-0 text-center
                      ${!isSelected ? "group-hover:bg-gray-50!" : ""}
                    `}
                                style={{
                                  width: cell.column.getSize(),
                                  minWidth: cell.column.columnDef.minSize,
                                  maxWidth: cell.column.getSize(),
                                  ...(!isSelected &&
                                      cell.column.columnDef.meta?.backgroundColor && {
                                        backgroundColor:
                                        cell.column.columnDef.meta.backgroundColor,
                                      }),
                                  borderLeft: cell.column.columnDef.meta?.borderLeft,
                                  borderRight: cell.column.columnDef.meta?.border
                                      ? `${cell.column.columnDef.meta.border}px solid #d1d5db`
                                      : undefined,
                                  ...(cell.column.columnDef.meta?.fixed && {
                                    position: "sticky",
                                    left: calculateFixedLeft(
                                        row
                                            .getVisibleCells()
                                            .filter(
                                                (c) =>
                                                    !table
                                                        .getState()
                                                        .grouping.includes(c.column.id),
                                            ),
                                        cell,
                                    ),
                                    zIndex: 10,
                                  }),
                                }}
                            >
                              <div className="whitespace-nowrap overflow-hidden text-ellipsis w-full">
                                {flexRender(
                                    cell.column.columnDef.cell,
                                    cell.getContext(),
                                )}
                              </div>
                            </td>
                        ))}
                  </tr>
                  {/* 확장 행 렌더링 */}
                  {renderSubComponent && renderSubComponent({ row: row })}
                  {/* 확장행2 */}
                  {subColumns &&
                      subDataKey &&
                      expandedRows[row.original.pjtPjtId || row.original.id] &&
                      (() => {
                        const subData = row.original[subDataKey];
                        const summary = subSummaryFn
                            ? subSummaryFn(subData, row.original)
                            : null;

                        const getValue = (item, accessor) => {
                          if (!accessor) return "";
                          if (typeof accessor === "function") {
                            return accessor(item);
                          }
                          return item[accessor];
                        };

                        const visibleCells = row.getVisibleCells().filter((cell) => {
                          const columnId = cell.column.id;
                          return !table.getState().grouping.includes(columnId);
                        });

                        return (
                            <>
                              {subData?.map((item, idx) => {
                                const isFirst = idx === 0;
                                const isLast = idx === subData.length - 1;
                                return (
                                    <tr
                                        key={`${row.id}-sub-${idx}`}
                                        className="bg-gray-100"
                                    >
                                      {visibleCells.map((cell) => {
                                        const columnKey = cell.column.id;
                                        const subColumn = subColumns.find(
                                            (sub) => sub.columnKey === columnKey,
                                        );

                                        return (
                                            <td
                                                key={`${columnKey}-${idx}`}
                                                className={`py-1 px-2 text-center text-xs ${
                                                    isFirst ? "border-t border-gray-300" : ""
                                                } ${
                                                    isLast ? "border-b border-gray-300" : ""
                                                }`}
                                                style={{
                                                  width: cell.column.getSize(),
                                                  minWidth: cell.column.columnDef.minSize,
                                                  maxWidth: cell.column.getSize(),
                                                }}
                                            >
                                              {subColumn?.cell
                                                  ? subColumn.cell(item)
                                                  : subColumn
                                                      ? getValue(item, subColumn.accessor)
                                                      : ""}
                                            </td>
                                        );
                                      })}
                                    </tr>
                                );
                              })}
                              {summary && (
                                  <tr className="bg-blue-100 font-semibold">
                                    {visibleCells.map((cell) => {
                                      const columnKey = cell.column.id;
                                      return (
                                          <td
                                              key={`summary-${columnKey}`}
                                              className="py-1 px-2 border-b border-gray-200 text-center text-xs"
                                              style={{
                                                width: cell.column.getSize(),
                                                minWidth: cell.column.columnDef.minSize,
                                                maxWidth: cell.column.getSize(),
                                              }}
                                          >
                                            {summary[columnKey] || ""}
                                          </td>
                                      );
                                    })}
                                  </tr>
                              )}
                            </>
                        );
                      })()}
                  {/* 그룹 내 마지막 데이터 행 다음에 소계 추가 */}
                  {isLastDataInGroup && (
                      <tr
                          className="bg-gray-100 border-b-2 border-blue-300 font-semibold h-[25px]"
                      >
                        {row
                            .getVisibleCells()
                            .filter((cell) => {
                              const columnId = cell.column.id;
                              const isGroupedColumn = table
                                  .getState()
                                  .grouping.includes(columnId);
                              return !isGroupedColumn;
                            })
                            .map((cell, index) => {
                              const columnId = cell.column.id;
                              const calculation = summaryCalculations[columnId];

                              let content = "";
                              if (index === 0) {
                                content = "소계";
                              } else if (calculation) {
                                if (typeof calculation === "function") {
                                  content = calculation(groupData);
                                } else if (typeof calculation === "object") {
                                  content = calculation.calculate(groupData);
                                }
                              }

                              return (
                                  <td
                                      key={`subtotal-${columnId}`}
                                      className=" text-center text-xs"
                                      style={{
                                        width: cell.column.getSize(),
                                        minWidth: cell.column.columnDef.minSize,
                                        maxWidth: cell.column.getSize(),
                                        ...(cell.column.columnDef.meta?.fixed && {
                                          position: "sticky",
                                          left: calculateFixedLeft(
                                              row
                                                  .getVisibleCells()
                                                  .filter(
                                                      (c) =>
                                                          !table
                                                              .getState()
                                                              .grouping.includes(c.column.id),
                                                  ),
                                              cell,
                                          ),
                                          zIndex: 10,
                                        }),
                                      }}
                                  >
                                    {content}
                                  </td>
                              );
                            })}
                      </tr>
                  )}
                </Fragment>
            );
          })
      ) : (
          <tr>
            {!isAdd && (
                <td
                    colSpan={emptyRowColumnCount}
                    className="text-center text-gray-500"
                    style={{ height: `${pageSize * 25}px` }}
                >
                  데이터가 없습니다.
                </td>
            )}
          </tr>
      )}

      {enableVirtualization && paddingBottom > 0 && (
          <tr>
            <td
                colSpan={emptyRowColumnCount}
                style={{ height: `${paddingBottom}px` }}
            />
          </tr>
      )}

      {/* 빈 행을 추가하여 높이를 채움 */}
      {emptyRowsCount > 0 &&
          Array.from({ length: emptyRowsCount }).map((_, index) => (
              <tr key={`empty-${index}`} className="h-[25px]">
                <td
                    colSpan={emptyRowColumnCount}
                    className="border-b border-gray-200"
                >
                  &nbsp;
                </td>
              </tr>
          ))}
      {/* 합계 행 */}
      {showSummary && rows.length > 0 && (
          <tr className="sticky bottom-0 bg-blue-100 border-t-2 border-blue-300 font-semibold h-[25px] z-20">
            {rows[0]
                .getVisibleCells()
                .filter((cell) => {
                  const columnId = cell.column.id;
                  const isGroupedColumn = table
                      .getState()
                      .grouping.includes(columnId);
                  return !isGroupedColumn;
                })
                .map((cell, index) => {
                  const columnId = cell.column.id;
                  const calculation = summaryCalculations[columnId];

                  let content = "";
                  let cellClassName = "";
                  if (index === 0) {
                    content = "합계";
                  } else if (calculation) {
                    const data = rows
                        .filter((row) => !row.getIsGrouped())
                        .map((row) => row.original);
                    if (typeof calculation === "function") {
                      content = calculation(data);
                    } else if (typeof calculation === "object") {
                      content = calculation.calculate(data);
                      cellClassName = calculation.cellClassName || "";
                    }
                  }

                  return (
                      <td
                          key={`summary-${columnId}`}
                          className={`py-1 px-2 border-b border-gray-200 last:border-r-0 whitespace-nowrap overflow-hidden ${
                              cellClassName || "text-center"
                          } bg-blue-100`}
                          style={{
                            ...(cell.column.columnDef.meta?.fixed && {
                              position: "sticky",
                              left: calculateFixedLeft(
                                  rows[0]
                                      .getVisibleCells()
                                      .filter(
                                          (c) =>
                                              !table.getState().grouping.includes(c.column.id),
                                      ),
                                  cell,
                              ),
                              zIndex: 30,
                            }),
                          }}
                      >
                        {content}
                      </td>
                  );
                })}
          </tr>
      )}
      </tbody>
  );
};