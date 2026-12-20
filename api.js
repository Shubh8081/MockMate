import axios from 'axios';
export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api', timeout: 10000 });
export const questionsApi = {
  list: (params={}) => api.get('/questions', {params}),
  get: id => api.get(`/questions/${id}`),
};
export const sessionsApi = {
  list: (params={}) => api.get('/sessions', {params}),
  get: id => api.get(`/sessions/${id}`),
  create: data => api.post('/sessions', data),
  saveAnswer: (id, qid, data) => api.patch(`/sessions/${id}/answers/${qid}`, data),
  saveReview: (id, qid, data) => api.patch(`/sessions/${id}/reviews/${qid}`, data),
  complete: id => api.patch(`/sessions/${id}/complete`),
  stats: (params={}) => api.get('/sessions/stats', {params}),
};