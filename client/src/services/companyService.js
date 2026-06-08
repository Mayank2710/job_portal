import { api } from "./api";

export const companyService = {
  async getCompanies() {
    const { data } = await api.get("/company");
    return data;
  },

  async createCompany(payload) {
    const { data } = await api.post("/company", payload);
    return data;
  },

  async updateCompany(companyId, payload) {
    const { data } = await api.put(`/company/${companyId}`, payload);
    return data;
  },
};
