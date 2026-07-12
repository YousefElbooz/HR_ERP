const API_BASE_URL = 'http://localhost:8000/api';

export const api = {
  get: async (endpoint: string) => {
    return request(endpoint, { method: 'GET' });
  },
  post: async (endpoint: string, data: any) => {
    return request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

async function request(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem('token');
  
  const headers: HeadersInit = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'An error occurred');
  }

  return response.json();
}
