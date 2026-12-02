import type { ApiResponse } from "@/types/portfolio";

type ApiFetchOptions = Omit<RequestInit, "body" | "headers"> & {
  body?: unknown;
  headers?: HeadersInit;
  admin?: boolean;
};

export async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<ApiResponse<T>> {
  const { admin = path.startsWith("/api/admin"), body, headers, ...requestOptions } =
    options;
  const method = (requestOptions.method ?? "GET").toUpperCase();
  const requestHeaders = new Headers(headers);
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
  const requestBody: BodyInit | undefined =
    body === undefined
      ? undefined
      : isFormData
        ? (body as FormData)
        : JSON.stringify(body);

  if (!isFormData) requestHeaders.set("Content-Type", "application/json");
  if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
    requestHeaders.set("X-Requested-With", "fetch");
  }

  try {
    const response = await fetch(path, {
      ...requestOptions,
      method,
      headers: requestHeaders,
      credentials: "same-origin",
      ...(requestBody !== undefined ? { body: requestBody } : {}),
    });

    if (response.status === 401 && admin && typeof window !== "undefined") {
      window.location.assign(new URL("/admin/login", window.location.origin).toString());
    }

    const payload = (await response.json().catch(() => null)) as
      | ApiResponse<T>
      | null;
    if (response.status === 429) {
      return {
        success: false,
        error: "Too many messages right now. Please try again later.",
      };
    }
    if (payload && typeof payload === "object" && "success" in payload) {
      return payload;
    }
    return {
      success: false,
      error: "Something went wrong. Please try again.",
    };
  } catch {
    return {
      success: false,
      error: "Unable to connect right now. Please check your connection and try again.",
    };
  }
}
