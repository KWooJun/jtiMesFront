"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { loginSchema, type LoginFormData } from "./types";

export default function LoginForm() {
  const [authError, setAuthError] = useState<string>("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setAuthError("");
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("로그인 실패");
      }
      window.location.href = "/";
    } catch {
      setAuthError("로그인에 실패했습니다. 아이디와 비밀번호를 확인해주세요.");
    }
  };

  const onError = () => {
    setAuthError("");
  };

  return (
      <form onSubmit={handleSubmit(onSubmit, onError)} className="space-y-8 w-75">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label
                htmlFor="id"
                className="block text-sm font-medium text-gray-700"
            >
              ID
            </label>
          </div>
          <div className="flex items-center border border-gray-300 rounded-lg transition-all duration-200">
            <input
                id="id"
                type="text"
                {...register("email")}
                disabled={isSubmitting}
                className="flex-1 px-3 py-3 rounded-lg outline-none text-sm"
                placeholder="아이디를 입력해주세요."
                onInput={() => {
                  if (authError) setAuthError("");
                }}
            />
            <span className="px-3 text-gray-700 text-base whitespace-nowrap">
            @jtiltd.co.kr
          </span>
          </div>
          {errors.email && (
              <p className="text-red-500 text-sm mt-1 absolute">
                {errors.email.message}
              </p>
          )}
          {authError && (
              <p className="text-red-500 text-sm mt-1 absolute">{authError}</p>
          )}
        </div>

        <div>
          <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
          >
            Password
          </label>
          <input
              id="password"
              type="password"
              {...register("password")}
              disabled={isSubmitting}
              className="w-full px-3 py-3 border border-gray-300 rounded-lg outline-none text-sm transition-all duration-200"
              placeholder="비밀번호를 입력해주세요."
              onInput={() => {
                if (authError) setAuthError("");
              }}
          />
          {errors.password && (
              <p className="text-red-500 text-sm mt-1 absolute">
                {errors.password.message}
              </p>
          )}
        </div>

        <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-brand-primary-light hover:bg-brand-primary text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 mt-6 disabled:bg-gray-400"
        >
          {isSubmitting ? "로그인 중..." : "로그인"}
        </button>
      </form>
  );
}