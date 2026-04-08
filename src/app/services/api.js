const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json'
    },
    ...options
  });
  let data;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message = data?.error || data?.message || response.statusText || 'Request failed';
    throw new Error(message);
  }

  return data;
}

export function registerUser(payload) {
  return apiRequest('/api/users/register', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function requestOtp(payload) {
  return apiRequest('/api/users/request-otp', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function verifyOtp(payload) {
  return apiRequest('/api/users/verify-otp', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}
