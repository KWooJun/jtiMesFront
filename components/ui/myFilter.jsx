"use client";

import MyDatepicker from "./input/myDatepicker";
import MySelect from "./input/mySelect";
import { useAlert } from "@/hooks/useAlert";
import { Search, RotateCcw } from "lucide-react";
import { useState, useEffect } from "react";

export default function MyFilter({
  filterOptions,
  onSearch,
  initialValues = {},
}) {
  const [filters, setFilters] = useState(initialValues);
  const [startDate, setStartDate] = useState(
    initialValues.period?.startDate || "",
  );
  const [endDate, setEndDate] = useState(initialValues.period?.endDate || "");
  const [startMonth, setStartMonth] = useState(
    initialValues.monthPeriod?.startMonth || "",
  );
  const [endMonth, setEndMonth] = useState(
    initialValues.monthPeriod?.endMonth || "",
  );
  const { showWarning } = useAlert();

  useEffect(() => {
    setFilters(initialValues);
  }, [JSON.stringify(initialValues)]);

  const handleChange = (id, value, filterType, option) => {
    // ✅ MySelect에서 {target: {value: ...}} 형태로 오는 경우 처리
    const actualValue = value?.target?.value ?? value;

    setFilters((prev) => ({ ...prev, [id]: actualValue }));

    // year 선택 시 period 업데이트
    if (id === "autoYear" && actualValue) {
      const start = `${actualValue}-01-01`;
      const end = `${actualValue}-12-31`;
      setStartDate(start);
      setEndDate(end);
      setFilters((prev) => ({
        ...prev,
        [id]: actualValue,
        period: { startDate: start, endDate: end },
      }));
    }

    if (id === "autoYearMonth" && actualValue) {
      const start = `${actualValue}-01`;
      const end = `${actualValue}-12`;
      setStartMonth(start);
      setEndMonth(end);
      setFilters((prev) => ({
        ...prev,
        [id]: actualValue,
        monthPeriod: { startMonth: start, endMonth: end },
      }));
    }
  };

  const handleDateChange = (dates, filterType, option) => {
    const [start, end] = dates;

    // validatePeriod가 있으면 검증
    if (option?.validatePeriod && start && end) {
      if (!option.validatePeriod(start, end)) {
        showWarning("시작일과 종료일의 연도가 일치해야 합니다.");
        return;
      }
    }

    setStartDate(start);
    setEndDate(end);

    const periodValue = {
      startDate: start || "",
      endDate: end || "",
    };

    setFilters((prev) => ({ ...prev, period: periodValue }));
  };

  const handleSearch = async () => {
    const clientFilters = {};
    const serverFilters = {};

    // ✅ period 값 추가
    if (startDate || endDate) {
      const periodValue = { startDate: startDate || "", endDate: endDate || "" };
      // period 타입 filterOption 찾기
      const periodOption = filterOptions.find((opt) => opt.type === "period");
      if (periodOption) {
        if (periodOption.filterType === "client") {
          clientFilters.period = periodValue;
        } else {
          serverFilters.period = periodValue;
        }
      }
    }

    filterOptions.forEach((option) => {
      // period 타입은 위에서 이미 처리했으므로 스킵
      if (option.type === "period") return;

      let value = filters[option.id];

      // year 값이 있으면 period로 변환
      if (option.id === "year" && value) {
        clientFilters["year"] = value; // ✅ 추가!
        serverFilters["period"] = {
          startDate: `${value}-01-01`,
          endDate: `${value}-12-31`,
        };
        return;
      }

      // boolean 문자열을 boolean으로 먼저 변환
      if (value === "true") value = true;
      if (value === "false") value = false;

      // null, undefined, 빈 문자열만 제외 (false는 유효한 값)
      if (value !== undefined && value !== null && value !== "") {
        if (option.filterType === "client") {
          clientFilters[option.id] = value;
        } else if (option.filterType === "server") {
          serverFilters[option.id] = value;
        }
      }
    });

    console.log(serverFilters);
    console.log(clientFilters);

    try {
      await onSearch({
        client: clientFilters,
        server: serverFilters,
      });
    } catch (error) {
      console.error("Search failed: ", error);
    }
  };

  const handleReset = async () => {
    const clientFilters = {};
    const serverFilters = {};

    // 모든 필터를 initialValues로 완전 교체
    setFilters(initialValues);

    // startDate, endDate 등도 초기화
    setStartDate(initialValues.period?.startDate || "");
    setEndDate(initialValues.period?.endDate || "");
    setStartMonth(initialValues.monthPeriod?.startMonth || "");
    setEndMonth(initialValues.monthPeriod?.endMonth || "");

    // initialValues의 모든 값을 필터에 포함
    filterOptions.forEach((option) => {
      const value = initialValues[option.id];

      if (value !== undefined && value !== null && value !== "") {
        if (option.filterType === "client") {
          clientFilters[option.id] = value;
        } else if (option.filterType === "server") {
          serverFilters[option.id] = value;
        }
      }
    });

    try {
      await onSearch({
        client: clientFilters,
        server: serverFilters,
      });
    } catch (error) {
      console.error("Reset search failed: ", error);
    }
  };

  const getCurrentValue = (option) => {
    return filters[option.id] || "";
  };

  const renderFilter = (option) => {
    switch (option.type) {
      case "select":
        return (
          <MySelect
            option={option}
            value={getCurrentValue(option)}
            onChange={(e) =>
              handleChange(option.id, e.target.value, option.filterType, option)
            }
            placeholder={option.placeholder || "선택"}
          />
        );
      case "input":
        return (
          <input
            value={getCurrentValue(option)}
            onChange={(e) =>
              handleChange(option.id, e.target.value, option.filterType)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
            placeholder={option.placeholder || "입력"}
            className="bg-gray-50 min-w-28 p-1 rounded border border-gray-200 text-sm pl-3 text-gray-500 focus:outline-orange-400 focus:bg-orange-100"
          />
        );

      case "date":
        return (
          <input
            type="date"
            value={getCurrentValue(option)}
            onChange={(e) =>
              handleChange(option.id, e.target.value, option.filterType)
            }
            placeholder={option.placeholder || "입력"}
            className="bg-gray-50 min-w-28 p-1 rounded border border-gray-200 text-xs pl-3 text-gray-500 focus:outline-orange-400 focus:bg-orange-100"
          />
        );
      case "period":
        return (
          <MyDatepicker
            startDate={startDate}
            endDate={endDate}
            onChange={(update) =>
              handleDateChange(update, option.filterType, option)
            }
          />
        );
      case "monthPeriod":
        return (
          <div className="flex justify-between gap-1 items-center">
            <input
              type="month"
              value={startMonth || ""}
              onChange={(e) => {
                const start = e.target.value;
                setStartMonth(start);
                setFilters((prev) => ({
                  ...prev,
                  monthPeriod: { startMonth: start, endMonth: endMonth },
                }));
              }}
              className="text-xs border border-gray-200 p-1 pl-2 min-w-28 h-8 rounded bg-gray-50 text-gray-500 focus:outline-orange-400 focus:bg-orange-100"
              placeholder="시작월"
            />
            <span className="text-gray-500">~</span>
            <input
              type="month"
              value={endMonth || ""}
              onChange={(e) => {
                const end = e.target.value;
                setEndMonth(end);
                setFilters((prev) => ({
                  ...prev,
                  monthPeriod: { startMonth: startMonth, endMonth: end },
                }));
              }}
              className="text-xs border border-gray-200 p-1 pl-2 min-w-28 h-8 rounded bg-gray-50 text-gray-500 focus:outline-orange-400 focus:bg-orange-100"
              placeholder="종료월"
            />
          </div>
        );
      case "radio":
        return (
          <div className="flex gap-3 mt-1">
            {option.options?.map((radioOption) => (
              <label
                key={radioOption.value}
                className="flex items-center gap-0.5 cursor-pointer"
              >
                <input
                  type="radio"
                  name={option.id}
                  value={radioOption.value}
                  checked={getCurrentValue(option) === radioOption.value}
                  onChange={(e) =>
                    handleChange(option.id, e.target.value, option.filterType)
                  }
                  className="w-3 h-3 text-primary-600 bg-gray-100 border-gray-300"
                />
                <span className="text-[0.7rem] text-gray-700 truncate">
                  {radioOption.label}
                </span>
              </label>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex w-full items-center gap-4 rounded-lg rounded-tr-sm bg-white pr-4 py-2 drop-shadow-sm hover:drop-shadow-blue-500 border border-blue-300 relative z-40">
      <div className="grid grid-cols-8 2xl:grid-cols-10 gap-x-8 gap-y-4 w-312 2xl:w-390">
        {filterOptions.map((option, idx) => {
          const isFirstIn8Col = idx % 8 === 0;
          const isFirstIn10Col = idx % 10 === 0;
          return (
            <div
              key={option.id}
              className={`flex flex-col gap-1 pl-4 border-gray-100 h-13 ${
                !isFirstIn8Col ? "border-l-2 2xl:border-l-0" : ""
              } ${!isFirstIn10Col ? "2xl:border-l-2" : ""} ${
                option.type === "period" || option.type === "monthPeriod"
                  ? "col-span-2"
                  : ""
              }`}
            >
              <div className="text-gray-800 font-bold text-xs flex items-center gap-1">
                {option.label || option.id}
              </div>
              {renderFilter(option)}
            </div>
          );
        })}
      </div>

      <div className="ml-auto flex gap-2 items-center">
        <button
          onClick={handleSearch}
          className="relative text-xs font-medium
        transition-all duration-200 ease-in-out
        transform active:scale-[0.98]
        focus:outline-none focus:ring-2 focus:ring-offset-2
        shadow-sm hover:shadow-md
        hover:-translate-y-0.5
        hover:cursor-pointer bg-linear-to-r from-blue-400 to-blue-600 p-2 rounded-full text-white"
        >
          <Search />
        </button>
        <button
          onClick={handleReset}
          className="relative text-xs font-medium
        transition-all duration-200 ease-in-out
        transform active:scale-[0.98]
        focus:outline-none focus:ring-2 focus:ring-offset-2
        shadow-sm hover:shadow-md
        hover:-translate-y-0.5
        w-6 h-6
        hover:cursor-pointer bg-linear-to-r bg-gray-500 rounded-md text-white flex items-center justify-center"
        >
          <RotateCcw size={12} />
        </button>
      </div>
    </div>
  );
}
