import { api } from "./api";

export const jobService = {
  async getJobs() {
    const { data } = await api.get("/job");
    return data;
  },

  async getJobById(jobId) {
    const { data } = await api.get(`/job/${jobId}`);
    return data;
  },

  async createJob(payload) {
    const { data } = await api.post("/job", payload);
    return data;
  },

  async updateJob(jobId, payload) {
    const { data } = await api.put(`/job/${jobId}`, payload);
    return data;
  },

  async deleteJob(jobId) {
    const { data } = await api.delete(`/job/${jobId}`);
    return data;
  },
};
