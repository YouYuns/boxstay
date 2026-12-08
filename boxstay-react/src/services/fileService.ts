import instance from "@/api/interceptors";
import { apiClient } from "@/api/apiClient";

export const fileService = {
  uploadMulti: (files: File[]) => {
    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));
    return apiClient<string[]>(() =>
      instance.post("/api/files/upload-multi", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
    );
  },
};
