import { api } from "./api";

export const profileService = {
  async getProfile() {
    const { data } = await api.get("/user/profile");
    return data;
  },

  async updateProfile(payload) {
    const { data } = await api.put("/user/profile", payload);
    return data;
  },

  async uploadResume(file) {
    const formData = new FormData();
    formData.append("resume", file);

    const { data } = await api.post("/user/upload-resume", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return data;
  },
};
