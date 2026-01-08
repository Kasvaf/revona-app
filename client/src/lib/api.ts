// API client for Revona mortgage application

interface ApiError {
  message: string;
  errors?: any[];
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error: ApiError = await response.json().catch(() => ({
      message: `HTTP error ${response.status}`,
    }));
    throw new Error(error.message || "An error occurred");
  }
  return response.json();
}

// Auth API
export const auth = {
  register: async (userData: {
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    nationality?: string;
    residencyStatus?: string;
  }) => {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    return handleResponse(response);
  },

  login: async (email: string, password: string) => {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    return handleResponse(response);
  },

  getCurrentUser: async (userId: string) => {
    const response = await fetch("/api/auth/me", {
      headers: { "x-user-id": userId },
    });
    return handleResponse(response);
  },
};

// Users API
export const users = {
  update: async (userId: string, updates: any) => {
    const response = await fetch(`/api/users/${userId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    return handleResponse(response);
  },
};

// Applications API
export const applications = {
  create: async (applicationData: any) => {
    const response = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(applicationData),
    });
    return handleResponse(response);
  },

  getById: async (id: string) => {
    const response = await fetch(`/api/applications/${id}`);
    return handleResponse(response);
  },

  getByUser: async (userId: string) => {
    const response = await fetch(`/api/users/${userId}/applications`);
    return handleResponse(response);
  },

  update: async (id: string, updates: any) => {
    const response = await fetch(`/api/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    return handleResponse(response);
  },

  submit: async (id: string) => {
    const response = await fetch(`/api/applications/${id}/submit`, {
      method: "POST",
    });
    return handleResponse(response);
  },
};

// Documents API
export const documents = {
  upload: async (documentData: {
    applicationId: string;
    userId: string;
    documentType: string;
    fileName: string;
    fileSize?: number;
    mimeType?: string;
  }) => {
    const response = await fetch("/api/documents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(documentData),
    });
    return handleResponse(response);
  },

  getByApplication: async (applicationId: string) => {
    const response = await fetch(`/api/applications/${applicationId}/documents`);
    return handleResponse(response);
  },

  updateStatus: async (
    id: string,
    status: string,
    rejectionReason?: string
  ) => {
    const response = await fetch(`/api/documents/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, rejectionReason }),
    });
    return handleResponse(response);
  },

  delete: async (id: string) => {
    const response = await fetch(`/api/documents/${id}`, {
      method: "DELETE",
    });
    return handleResponse(response);
  },
};

// Offers API
export const offers = {
  create: async (offerData: any) => {
    const response = await fetch("/api/offers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(offerData),
    });
    return handleResponse(response);
  },

  getByApplication: async (applicationId: string) => {
    const response = await fetch(`/api/applications/${applicationId}/offers`);
    return handleResponse(response);
  },

  getFeatured: async (limit: number = 5) => {
    const response = await fetch(`/api/offers/featured?limit=${limit}`);
    return handleResponse(response);
  },

  updateStatus: async (id: string, status: string) => {
    const response = await fetch(`/api/offers/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    return handleResponse(response);
  },
};

// Signatures API
export const signatures = {
  create: async (signatureData: {
    applicationId: string;
    userId: string;
    documentName: string;
    documentType: string;
  }) => {
    const response = await fetch("/api/signatures", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(signatureData),
    });
    return handleResponse(response);
  },

  getByApplication: async (applicationId: string) => {
    const response = await fetch(`/api/applications/${applicationId}/signatures`);
    return handleResponse(response);
  },

  sign: async (id: string) => {
    const response = await fetch(`/api/signatures/${id}/sign`, {
      method: "POST",
    });
    return handleResponse(response);
  },
};

// Calculator API
export const calculator = {
  calculate: async (params: {
    propertyValue: number;
    downPayment: number;
    interestRate: number;
    loanTerm: number;
  }) => {
    const response = await fetch("/api/calculator/calculate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });
    return handleResponse<{
      loanAmount: number;
      monthlyPayment: number;
      totalPayment: number;
      totalInterest: number;
      ltv: number;
    }>(response);
  },
};
