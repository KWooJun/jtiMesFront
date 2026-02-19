// FormAutocomplete.tsx
import { useState, useEffect, useMemo, useRef, forwardRef } from "react";
import { createPortal } from "react-dom";
import { fetcher } from "@/libs/fetcher";

interface AutocompleteOption {
    id: number;
    productName: string;
}

interface FormAutocompleteProps {
    value?: number | string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    apiUrl: string;
    placeholder?: string;
    disabled?: boolean;
}

export const FormAutocomplete = forwardRef<HTMLInputElement, FormAutocompleteProps>(
    function FormAutocomplete(
        {
            value,
            onChange,
            apiUrl,
            placeholder = "검색...",
            disabled = false,
        },
        ref
    ) {
        const [searchTerm, setSearchTerm] = useState("");
        const [options, setOptions] = useState<AutocompleteOption[]>([]);
        const [isOpen, setIsOpen] = useState(false);
        const [isLoading, setIsLoading] = useState(false);
        const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });
        const inputRef = useRef<HTMLInputElement>(null);
        const [mounted, setMounted] = useState(false);

        useEffect(() => {
            setMounted(true);
        }, []);

        useEffect(() => {
            const loadOptions = async () => {
                try {
                    setIsLoading(true);
                    const response = await fetcher.get(apiUrl);

                    let data: AutocompleteOption[] = [];

                    if (Array.isArray(response)) {
                        data = response;
                    } else if (response && typeof response === "object" && "data" in response) {
                        data = Array.isArray(response.data) ? response.data : [];
                    }

                    setOptions(data);
                } catch (error) {
                    console.error("옵션 로드 실패:", error);
                    setOptions([]);
                } finally {
                    setIsLoading(false);
                }
            };

            if (apiUrl) {
                loadOptions();
            }
        }, [apiUrl]);

        useEffect(() => {
            const updatePosition = () => {
                if (isOpen && inputRef.current) {
                    const rect = inputRef.current.getBoundingClientRect();
                    setDropdownPosition({
                        top: rect.bottom + window.scrollY,
                        left: rect.left + window.scrollX,
                        width: rect.width,
                    });
                }
            };

            updatePosition();

            if (isOpen) {
                window.addEventListener("scroll", updatePosition, true);
                window.addEventListener("resize", updatePosition);

                return () => {
                    window.removeEventListener("scroll", updatePosition, true);
                    window.removeEventListener("resize", updatePosition);
                };
            }
        }, [isOpen]);

        const filteredOptions = useMemo(() => {
            if (!Array.isArray(options)) return [];
            if (!searchTerm) return options;

            return options.filter((option) => {
                if (!option || typeof option.productName !== "string") return false;
                return option.productName.toLowerCase().includes(searchTerm.toLowerCase());
            });
        }, [searchTerm, options]);

        // value(id)로 선택된 제품명 찾기
        const displayValue = useMemo(() => {
            if (value && options.length > 0) {
                const selected = options.find((opt) => opt.id === Number(value));
                if (selected) return selected.productName;
            }
            return searchTerm;
        }, [value, options, searchTerm]);

        const handleSelect = (option: AutocompleteOption) => {
            if (onChange) {
                // id를 e.target.value 형태로 전달
                const fakeEvent = {
                    target: { value: String(option.id) },
                } as React.ChangeEvent<HTMLInputElement>;
                onChange(fakeEvent);
            }
            setSearchTerm(option.productName);
            setIsOpen(false);
        };

        const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const newValue = e.target.value;
            setSearchTerm(newValue);
            setIsOpen(true);

            if (value && onChange) {
                const fakeEvent = {
                    target: { value: "0" },
                } as React.ChangeEvent<HTMLInputElement>;
                onChange(fakeEvent);
            }
        };

        const handleFocus = () => {
            setIsOpen(true);
        };

        const dropdown = isOpen && !isLoading && mounted && (
            <>
                <div
                    className="fixed inset-0"
                    style={{ zIndex: 99998 }}
                    onClick={() => setIsOpen(false)}
                />
                {Array.isArray(filteredOptions) && filteredOptions.length > 0 ? (
                    <div
                        className="fixed bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto"
                        style={{
                            top: `${dropdownPosition.top}px`,
                            left: `${dropdownPosition.left}px`,
                            width: `${dropdownPosition.width}px`,
                            zIndex: 99999,
                        }}
                    >
                        {filteredOptions.map((option) => (
                            <div
                                key={option.id}
                                onClick={() => handleSelect(option)}
                                className="px-3 py-2 cursor-pointer hover:bg-blue-50 transition-colors"
                            >
                                {option.productName}
                            </div>
                        ))}
                    </div>
                ) : searchTerm ? (
                    <div
                        className="fixed bg-white border border-gray-300 rounded-md shadow-lg p-3 text-gray-500 text-center"
                        style={{
                            top: `${dropdownPosition.top}px`,
                            left: `${dropdownPosition.left}px`,
                            width: `${dropdownPosition.width}px`,
                            zIndex: 99999,
                        }}
                    >
                        검색 결과가 없습니다
                    </div>
                ) : null}
            </>
        );

        return (
            <>
                <div className="relative w-full">
                    <input
                        ref={inputRef}
                        type="text"
                        value={displayValue}
                        onChange={handleInputChange}
                        onFocus={handleFocus}
                        placeholder={placeholder}
                        disabled={isLoading || disabled}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                    />

                    {isLoading && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                            <div className="animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                        </div>
                    )}
                </div>

                {mounted && typeof document !== "undefined" && createPortal(dropdown, document.body)}
            </>
        );
    }
);