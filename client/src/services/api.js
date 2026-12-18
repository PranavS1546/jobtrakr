const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const details = Array.isArray(payload.errors) ? ` ${payload.errors.join(" ")}` : "";
    throw new Error((payload.message || "Request failed.") + details);
  }

  return payload;
}

export function fetchApplications(filters = {}) {
  const params = new URLSearchParams();
  if (filters.search) params.set("search", filters.search);
  if (filters.status && filters.status !== "All") params.set("status", filters.status);
  if (filters.workMode && filters.workMode !== "All") params.set("workMode", filters.workMode);
  if (filters.sort) params.set("sort", filters.sort);

  const query = params.toString();
  return request(`/applications${query ? `?${query}` : ""}`);
}

export function fetchStats() {
  return request("/applications/stats");
}

export function createApplication(data) {
  return request("/applications", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateApplication(id, data) {
  return request(`/applications/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteApplication(id) {
  return request(`/applications/${id}`, {
    method: "DELETE",
  });
}
