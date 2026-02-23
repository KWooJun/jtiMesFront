"use client";

import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";

export function useRoles() {
    const { data, isLoading } = useSWR("/api/system/user-role", fetcher.get);
    return { roles: data || [], isLoading };
}