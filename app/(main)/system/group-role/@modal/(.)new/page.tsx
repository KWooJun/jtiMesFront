"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form from "../../_forms/form1";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useGroupRolePage } from "../../groupRolePageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { groupRoleSchema, GroupRoleType } from "../../types";

export default function NewGroupRoleModal() {
  const router = useRouter();
  const { setSelectedRow } = useGroupRolePage();
  const { showSuccess, showError } = useAlert();
  const { validate } = useValidation();

  const { control, handleSubmit, setValue } = useForm<GroupRoleType>({
    defaultValues: {
      groupName: "",
      isUsed: true,
    },
  });

  const handleClose = () => {
    router.back();
  };

  const onSubmit = async (data: GroupRoleType) => {
    try {
      const parsed = groupRoleSchema.parse(data);

      if (!validate(groupRoleSchema, parsed)) {
        return;
      }

      const result = await fetcher.post("/api/system/group", parsed);
      setSelectedRow(result);
      await mutate("/api/system/group-role");
      showSuccess("그룹권한이 성공적으로 등록되었습니다");
      router.back();
    } catch (error) {
      console.error("그룹권한 등록 오류:", error);
      showError(
          error instanceof Error ? error.message : "그룹권한 등록에 실패했습니다."
      );
    }
  };

  return (
      <MyModal isOpen={true} onClose={handleClose} title="그룹권한 등록">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Form control={control} setValue={setValue} />
          <span className="flex justify-end mt-4">
                    <MyButton type="submit">저장</MyButton>
                </span>
        </form>
      </MyModal>
  );
}