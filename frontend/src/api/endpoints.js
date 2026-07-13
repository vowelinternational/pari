import client from "./client";

export const authApi = {
  register: (data) => client.post("/auth/register", data),
  login: (data) => client.post("/auth/login", data),
};

export const userApi = {
  me: () => client.get("/users/me"),
  update: (data) => client.patch("/users/me", data),
};

export const familyApi = {
  create: (data) => client.post("/family/create", data),
  join: (data) => client.post("/family/join", data),
  me: () => client.get("/family/me"),
};

export const incomeApi = {
  list: () => client.get("/income"),
  create: (data) => client.post("/income", data),
  update: (id, data) => client.patch(`/income/${id}`, data),
  remove: (id) => client.delete(`/income/${id}`),
  sources: () => client.get("/income/sources"),
};

export const expenseApi = {
  list: () => client.get("/expenses"),
  create: (data) => client.post("/expenses", data),
  update: (id, data) => client.patch(`/expenses/${id}`, data),
  remove: (id) => client.delete(`/expenses/${id}`),
  categories: () => client.get("/expenses/categories"),
};

export const dashboardApi = {
  summary: () => client.get("/dashboard/summary"),
};

export const aiApi = {
  insights: () => client.get("/ai/insights"),
};
