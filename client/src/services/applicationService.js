import { api } from "./api";

export const applicationService = {
  async applyToJob(jobId, payload) {
    const { data } = await api.post(`/application/apply/${jobId}`, payload);
    return data;
  },

  async getMyApplications() {
    const { data } = await api.get("/application/my-applications");
    return data;
  },

  async getApplicantsByJob(jobId) {
    const { data } = await api.get(`/application/job/${jobId}`);
    return data;
  },

  async updateStatus(applicationId, status) {
    const { data } = await api.put(`/application/status/${applicationId}`, { status });
    return data;
  },
};
