import { FormRowController, FormTable } from "@/components/ui/form";
import { Control, useController } from "react-hook-form";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useState, useEffect } from "react";

interface Form3Props {
    control: Control<any>;
    index: number;
}

export default function Form3({ control, index }: Form3Props) {
    const { showSuccess, showError } = useAlert();
    const [isUploading, setIsUploading] = useState(false);
    const [uploadedFile, setUploadedFile] = useState<{
        id: number | null;
        fileName: string;
        originalName: string;
    } | null>(null);

    const { field: fileIdField } = useController({
        control,
        name: `files.${index}.fileId`,
    });

    const { field: fileNameField } = useController({
        control,
        name: `files.${index}.fileName`,
    });

    // 기존 파일 정보가 있으면 표시
    useEffect(() => {
        if (fileIdField.value && fileNameField.value) {
            setUploadedFile({
                id: fileIdField.value,
                fileName: fileNameField.value,
                originalName: fileNameField.value,
            });
        }
    }, [fileIdField.value, fileNameField.value]);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setIsUploading(true);

        try {
            const formData = new FormData();
            formData.append('file', file);

            const response = await fetch("/api/delivery/repair-history-file", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                throw new Error('파일 업로드 실패');
            }

            const result = await response.json();

            const uploadedFileInfo = {
                id: result.id,
                fileName: result.fileName || file.name,
                originalName: file.name,
            };

            setUploadedFile(uploadedFileInfo);
            fileIdField.onChange(result.id);
            fileNameField.onChange(file.name);

            showSuccess(`파일 "${file.name}"이 성공적으로 업로드되었습니다.`);
        } catch (error) {
            console.error("파일 업로드 오류:", error);
            showError("파일 업로드에 실패했습니다.");
            event.target.value = "";
        } finally {
            setIsUploading(false);
        }
    };

    const handleFileRemove = () => {
        setUploadedFile(null);
        fileIdField.onChange(null);
        fileNameField.onChange("");

        const fileInput = document.querySelector(`input[type="file"]`) as HTMLInputElement;
        if (fileInput) {
            fileInput.value = "";
        }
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
                                {!uploadedFile ? (
                                    <div>
                                        <button
                                            type="button"
                                            onClick={() => document.getElementById(`repair-file-input-${index}`)?.click()}
                                            disabled={isUploading}
                                            className="inline-flex items-center gap-2 px-2 py-1 bg-blue-600 text-gray-500 border border-gray-500 text-xs font-medium rounded-md cursor-pointer hover:bg-blue-700 transition-colors disabled:opacity-50"
                                        >
                                            파일 선택
                                        </button>
                                        <input
                                            id={`repair-file-input-${index}`}
                                            type="file"
                                            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xlsx,.xls"
                                            onChange={handleFileChange}
                                            disabled={isUploading}
                                            className="hidden"
                                        />
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-3">
                                        <div className="flex items-center space-x-2">
                                            <span className="text-sm text-green-700 font-medium">
                    {uploadedFile.originalName}
                </span>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleFileRemove}
                                            className="text-sm text-red-500 hover:text-red-700 font-medium"
                                        >
                                            삭제
                                        </button>
                                    </div>
                                )}
                                {isUploading && (
                                    <div className="flex items-center space-x-2 text-sm text-blue-600">
                                        <svg className="animate-spin h-4 w-4 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        <span>파일 업로드 중...</span>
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