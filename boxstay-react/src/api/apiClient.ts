import type { AxiosResponse } from "axios";
import type { ApiEnvelope } from "@/shared/types/api";

/**
 * fse-platform-react의 apiClient 패턴 유지 (ResponseService Envelope 자동 언래핑)
 */
export const apiClient = async <T>(
  apiCall: () => Promise<AxiosResponse<ApiEnvelope<T>>>,
): Promise<T> => {
  const res = await apiCall();
  const data = res?.data;

  if (data?.status === false || data?.httpStatus === "INTERNAL_SERVER_ERROR") {
    throw new Error(data?.resultMsg || "요청 처리 중 오류가 발생했습니다.");
  }

  if (data?.result !== undefined) return data.result;
  if (data?.list !== undefined) return data.list;

  return data as T;
};
