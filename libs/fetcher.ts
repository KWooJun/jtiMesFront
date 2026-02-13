async function refreshToken(): Promise<boolean> {
  try {
    const res = await fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include",
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function handleUnauthorized(
  errorData: any,
  retryFn: () => Promise<any>,
  retryCount: number,
): Promise<any> {
  // 토큰 만료인 경우 재시도
  if (errorData.code === "TOKEN_EXPIRED" && retryCount === 0) {
    const refreshed = await refreshToken();
    if (refreshed) {
      return retryFn();
    }
  }

  // 리프레시 실패 또는 재시도 초과 시 로그인 페이지로
  window.location.href = "/login";
  throw new Error("Unauthorized");
}

async function get<T>(url: string, retryCount = 0): Promise<T> {
  const res = await fetch(url, {
    credentials: "include",
  });

  if (!res.ok) {
    if (res.status === 401) {
      const errorData = await res.json().catch(() => ({}));
      return handleUnauthorized(
        errorData,
        () => get<T>(url, retryCount + 1),
        retryCount,
      );
    }

    const errorData = await res.json().catch(() => ({}));
    const error = new Error(
      errorData.error || "An error occurred while fetching the data.",
    );
    throw error;
  }

  return res.json();
}

async function post<T>(url: string, data: any, retryCount = 0): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    if (res.status === 401) {
      const errorData = await res.json().catch(() => ({}));
      return handleUnauthorized(
        errorData,
        () => post<T>(url, data, retryCount + 1),
        retryCount,
      );
    }

    const errorData = await res.json().catch(() => ({}));
    const error = new Error(
      errorData.error || "An error occurred while fetching the data.",
    );
    throw error;
  }

  return res.json();
}

async function put<T>(url: string, data: any, retryCount = 0): Promise<T> {
  const res = await fetch(url, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    if (res.status === 401) {
      const errorData = await res.json().catch(() => ({}));
      return handleUnauthorized(
        errorData,
        () => put<T>(url, data, retryCount + 1),
        retryCount,
      );
    }

    const errorData = await res.json().catch(() => ({}));
    const error = new Error(
      errorData.error || "An error occurred while fetching the data.",
    );
    throw error;
  }

  return res.json();
}

async function patch<T>(url: string, data: any, retryCount = 0): Promise<T> {
  const res = await fetch(url, {
    method: "PATCH",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    if (res.status === 401) {
      const errorData = await res.json().catch(() => ({}));
      return handleUnauthorized(
        errorData,
        () => patch<T>(url, data, retryCount + 1),
        retryCount,
      );
    }

    const errorData = await res.json().catch(() => ({}));
    const error = new Error(
      errorData.error || "An error occurred while fetching the data.",
    );
    throw error;
  }

  return res.json();
}

async function del<T>(url: string, retryCount = 0): Promise<T> {
  const res = await fetch(url, {
    method: "DELETE",
    credentials: "include",
  });

  if (!res.ok) {
    if (res.status === 401) {
      const errorData = await res.json().catch(() => ({}));
      return handleUnauthorized(
        errorData,
        () => del<T>(url, retryCount + 1),
        retryCount,
      );
    }

    const errorData = await res.json().catch(() => ({}));
    const error = new Error(
      errorData.error || "An error occurred while fetching the data.",
    );
    throw error;
  }

  return res.json();
}

export const fetcher = {
  get,
  post,
  put,
  patch,
  delete: del,
};

export default get;
