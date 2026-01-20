// API Service for AI Diagnostic Questionnaire

const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

// Session Management
export const createSession = async (userData = {}) => {
  const response = await fetch(`${API_BASE}/sessions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  });
  if (!response.ok) throw new Error('Failed to create session');
  return response.json();
};

export const getSession = async (sessionToken) => {
  const response = await fetch(`${API_BASE}/sessions/${sessionToken}`);
  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error('Failed to get session');
  }
  return response.json();
};

// Assessment CRUD
export const createAssessment = async (assessmentData) => {
  const response = await fetch(`${API_BASE}/assessments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(assessmentData)
  });
  if (!response.ok) throw new Error('Failed to create assessment');
  return response.json();
};

export const listAssessments = async (sessionId = null, status = null) => {
  const params = new URLSearchParams();
  if (sessionId) params.append('session_id', sessionId);
  if (status) params.append('status', status);
  
  const url = `${API_BASE}/assessments${params.toString() ? '?' + params.toString() : ''}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to list assessments');
  return response.json();
};

export const getAssessment = async (assessmentId) => {
  const response = await fetch(`${API_BASE}/assessments/${assessmentId}`);
  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error('Failed to get assessment');
  }
  return response.json();
};

export const updateAssessment = async (assessmentId, updateData) => {
  const response = await fetch(`${API_BASE}/assessments/${assessmentId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updateData)
  });
  if (!response.ok) throw new Error('Failed to update assessment');
  return response.json();
};

export const completeAssessment = async (assessmentId, answers, results) => {
  const response = await fetch(`${API_BASE}/assessments/${assessmentId}/complete`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ answers, results })
  });
  if (!response.ok) throw new Error('Failed to complete assessment');
  return response.json();
};

export const deleteAssessment = async (assessmentId) => {
  const response = await fetch(`${API_BASE}/assessments/${assessmentId}`, {
    method: 'DELETE'
  });
  if (!response.ok) throw new Error('Failed to delete assessment');
  return response.json();
};

// Export Functions
export const exportAssessmentPDF = async (assessmentId) => {
  const response = await fetch(`${API_BASE}/assessments/${assessmentId}/export/pdf`);
  if (!response.ok) throw new Error('Failed to export PDF');
  
  const blob = await response.blob();
  const contentDisposition = response.headers.get('Content-Disposition');
  let filename = `assessment_${assessmentId}.pdf`;
  
  if (contentDisposition) {
    const match = contentDisposition.match(/filename=([^;]+)/);
    if (match) filename = match[1].replace(/"/g, '');
  }
  
  // Trigger download
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  return { success: true, filename };
};

export const exportAssessmentJSON = async (assessmentId) => {
  const response = await fetch(`${API_BASE}/assessments/${assessmentId}/export/json`);
  if (!response.ok) throw new Error('Failed to export JSON');
  
  const blob = await response.blob();
  const contentDisposition = response.headers.get('Content-Disposition');
  let filename = `assessment_${assessmentId}.json`;
  
  if (contentDisposition) {
    const match = contentDisposition.match(/filename=([^;]+)/);
    if (match) filename = match[1].replace(/"/g, '');
  }
  
  // Trigger download
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  return { success: true, filename };
};

// Session Storage Helpers
const SESSION_KEY = 'ai_diagnostic_session';

export const saveSessionToStorage = (session) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

export const getSessionFromStorage = () => {
  const stored = localStorage.getItem(SESSION_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
};

export const clearSessionFromStorage = () => {
  localStorage.removeItem(SESSION_KEY);
};

// Initialize or restore session
export const initializeSession = async () => {
  const storedSession = getSessionFromStorage();
  
  if (storedSession?.session_token) {
    // Try to restore existing session
    const session = await getSession(storedSession.session_token);
    if (session) {
      return session;
    }
  }
  
  // Create new session
  const newSession = await createSession();
  saveSessionToStorage(newSession);
  return newSession;
};

export default {
  createSession,
  getSession,
  createAssessment,
  listAssessments,
  getAssessment,
  updateAssessment,
  completeAssessment,
  deleteAssessment,
  exportAssessmentPDF,
  exportAssessmentJSON,
  initializeSession,
  saveSessionToStorage,
  getSessionFromStorage,
  clearSessionFromStorage
};
