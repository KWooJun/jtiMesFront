"use client";

import { FormRowController, FormTable } from "@/components/ui/form";
import { Control, useController } from "react-hook-form";
import { useState } from "react";

interface Form3Props {
    control: Control<any>;
    index: number;
    onFileSelect?: (file: File) => void;
    onFileRemove?: () => void;
}

export default function Form3({ control, index, onFileSelect, onFileRemove }: Form3Props) {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const { field: fileIdField } = useController({
        control,
        name: `files.${index}.fileId`,
    });

    const { field: fileNameField } = useController({
        control,
        name: `files.${index}.fileName`,
    });

    const displayName = selectedFile?.name || fileNameField.value || "";

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setSelectedFile(file);
        fileNameField.onChange(file.name);
        fileIdField.onChange(null);
        onFileSelect?.(file);
    };

    const handleFileRemove = () => {
        setSelectedFile(null);
        fileIdField.onChange(null);
        fileNameField.onChange("");
        onFileRemove?.();
    };

    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: `files.${index}.file`,
                        label: "파일 등록",
                        children: (
                            <div className="space-y-2">
                                {!displayName ? (
                                    <div>
                                        <button
                                            type="button"
                                            onClick={() => document.getElementById(`repair-file-input-${index}`)?.click()}
                                            className="inline-flex items-center gap-2 px-2 py-1 bg-blue-600 text-gray-500 border border-gray-500 text-xs font-medium rounded-md cursor-pointer hover:bg-blue-700 transition-colors"
                                        >
                                            파일 선택
                                        </button>
                                        <input
                                            id={`repair-file-input-${index}`}
                                            type="file"
                                            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xlsx,.xls"
                                            onChange={handleFileChange}
                                            className="hidden"
                                        />
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-3">
                                        <span className="text-sm text-green-700 font-medium">
                                            {displayName}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={handleFileRemove}
                                            className="text-red-500 text-xs hover:text-red-700"
                                        >
                                            제거
                                        </button>
                                    </div>
                                )}
                            </div>
                        ),
                    },
                ]}
            />
        </FormTable>
    );
}