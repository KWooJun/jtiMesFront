// app/(main)/receiving/register/_forms/FormSelect.tsx
import { forwardRef } from "react";

interface FormSelectProps {
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    disabled?: boolean;
    options: { value: string; label: string }[];
    placeholder?: string;
}

export const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
    function FormSelect(
        { value, onChange, disabled = false, options, placeholder = "선택하세요" },
        ref
    ) {
        return (
            <select
                ref={ref}
                value={value || ""}
                onChange={onChange}
                disabled={disabled}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
            >
                <option value="">{placeholder}</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        );
    }
);