import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";

export interface SelectOption {
  value: string | number;
  label: string;
}

interface DeprecatedOptionProp {
  options: SelectOption[];
}

type Size = "small" | "default";

interface MySelectProps {
  option?: DeprecatedOptionProp | null;
  options?: SelectOption[] | null;
  value?: string | number | null;
  onChange?: (event: { target: { value: string | number } }) => void;
  placeholder?: string;
  size?: Size;
  disabled?: boolean;
}

interface SizeStyle {
  button: string;
  dropdown: string;
  option: string;
  icon: string;
  checkIcon: string;
  bg: string;
}

interface DropdownPosition {
  top: number;
  left: number;
  width: number;
}

export default function MySelect({
                                   option = null,
                                   options = null,
                                   value = null,
                                   onChange = () => {},
                                   placeholder = "선택",
                                   size = "default",
                                   disabled = false,
                                 }: MySelectProps) {
  const optionList: SelectOption[] = options || option?.options || [];
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [dropdownPosition, setDropdownPosition] = useState<DropdownPosition>({
    top: 0,
    left: 0,
    width: 0,
  });
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleOptionClick = (optionValue: string | number) => {
    onChange({ target: { value: optionValue } });
    setIsOpen(false);
  };

  // 드롭다운 위치 계산 - 수정된 부분
  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const updatePosition = () => {
        if (buttonRef.current) {
          const rect = buttonRef.current.getBoundingClientRect();
          const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
          const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

          setDropdownPosition({
            top: rect.bottom + scrollTop,
            left: rect.left + scrollLeft,
            width: rect.width,
          });
        }
      };

      updatePosition();

      // 스크롤이나 리사이즈 시 위치 재계산
      window.addEventListener('scroll', updatePosition, true);
      window.addEventListener('resize', updatePosition);

      return () => {
        window.removeEventListener('scroll', updatePosition, true);
        window.removeEventListener('resize', updatePosition);
      };
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target as Node) &&
          buttonRef.current &&
          !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 키보드 이벤트 처리
  useEffect(() => {
    if (!isOpen || !optionList.length) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowDown":
          event.preventDefault();
          setFocusedIndex((prev) =>
              prev < optionList.length - 1 ? prev + 1 : prev,
          );
          break;
        case "ArrowUp":
          event.preventDefault();
          setFocusedIndex((prev) => (prev > 0 ? prev - 1 : prev));
          break;
        case " ":
        case "Enter":
          event.preventDefault();
          if (focusedIndex >= 0 && focusedIndex < optionList.length) {
            handleOptionClick(optionList[focusedIndex].value);
          }
          break;
        case "Escape":
          event.preventDefault();
          setIsOpen(false);
          buttonRef.current?.focus();
          break;
        default:
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, focusedIndex, optionList]);

  // 드롭다운 열릴 때 현재 선택된 항목에 포커스
  useEffect(() => {
    if (isOpen && optionList.length) {
      const selectedIndex = optionList.findIndex((opt) => opt.value === value);
      setFocusedIndex(selectedIndex >= 0 ? selectedIndex : 0);
    } else {
      setFocusedIndex(-1);
    }
  }, [isOpen, value, optionList]);

  const selectedOption = optionList.find((opt) => opt.value === value);

  // 사이즈별 스타일 정의
  const sizeStyles: Record<Size, SizeStyle> = {
    default: {
      button: "min-w-28 h-8 px-3 pr-8 text-xs",
      dropdown: "mt-1",
      option: "px-3 py-2 text-xs",
      icon: "w-4 h-4 right-2",
      checkIcon: "w-4 h-4",
      bg: "bg-gray-50",
    },
    small: {
      button: "min-w-12 px-2 py-1 pr-6 text-xs",
      dropdown: "mt-0.5",
      option: "px-2 py-1.5 text-xs",
      icon: "w-3 h-3 right-1.5",
      checkIcon: "w-3 h-3",
      bg: "bg-white",
    },
  };

  const currentStyles = sizeStyles[size] || sizeStyles.default;

  return (
      <>
        <div className="relative">
          <button
              ref={buttonRef}
              type="button"
              disabled={disabled}
              onClick={() => !disabled && setIsOpen(!isOpen)}
              className={`
            ${currentStyles.button} w-full rounded text-left
            border-1 transition-all duration-200
            ${
                  disabled
                      ? `cursor-not-allowed bg-gray-200 border-gray-300`
                      : `focus:outline-orange-400 focus:bg-orange-100 truncate
                   ${
                          selectedOption
                              ? `text-gray-900 ${currentStyles.bg} ${size === "small" ? "border-gray-300" : "border-gray-200"}`
                              : `text-gray-400 ${currentStyles.bg} ${size === "small" ? "border-gray-300" : "border-gray-200"}`
                      }
                   ${isOpen ? " border-gray-400" : "hover:border-gray-400"}`
              }
          `}
          >
            <span>{selectedOption?.label || placeholder}</span>
            <svg
                className={`absolute ${currentStyles.icon} top-1/2 transform -translate-y-1/2 transition-transform duration-200 ${isOpen ? "rotate-180" : ""} text-gray-400`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
              <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>

        {/* 드롭다운 옵션들 - Portal로 body에 렌더링 */}
        {isOpen &&
            !disabled &&
            createPortal(
                <div
                    ref={dropdownRef}
                    style={{
                      position: "absolute",
                      top: `${dropdownPosition.top}px`,
                      left: `${dropdownPosition.left}px`,
                      width: `${dropdownPosition.width}px`,
                      zIndex: 9999,
                    }}
                    className={`${currentStyles.dropdown} bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto`}
                >
                  {optionList.map((opt, index) => (
                      <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleOptionClick(opt.value)}
                          className={`
                  w-full ${currentStyles.option} text-left transition-colors duration-150
                  hover:bg-green-50 hover:text-green-700
                  ${
                              value === opt.value
                                  ? "bg-green-100 text-green-800 font-medium"
                                  : focusedIndex === index
                                      ? "bg-green-50 text-green-700"
                                      : "text-gray-700"
                          }
                  ${index === 0 ? "rounded-t-md" : ""}
                  ${index === optionList.length - 1 ? "rounded-b-md" : ""}
                `}
                      >
                        <div className="flex items-center justify-between">
                          <span>{opt.label}</span>
                          {/* 선택된 항목에 체크 표시 */}
                          {value === opt.value && (
                              <svg
                                  className={`${currentStyles.checkIcon} text-green-600`}
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                              >
                                <path
                                    fillRule="evenodd"
                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                    clipRule="evenodd"
                                />
                              </svg>
                          )}
                        </div>
                      </button>
                  ))}
                </div>,
                document.body,
            )}
      </>
  );
}