import axios from 'axios';
import { authService } from './auth.js';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add auth token to requests
apiClient.interceptors.request.use(
    config => {
        const token = authService.getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    error => Promise.reject(error)
);

// Handle responses
apiClient.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            authService.logout();
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export const api = {
    // Exams
    getExams: () => apiClient.get('/exams'),
    getExam: (id) => apiClient.get(`/exams/${id}`),
    
    // Questions
    getQuestions: (examId) => apiClient.get(`/exams/${examId}/questions`),
    getQuestion: (examId, questionId) => apiClient.get(`/exams/${examId}/questions/${questionId}`),
    
    // Answers
    submitAnswer: (examId, questionId, answer) => apiClient.post(`/exams/${examId}/answers`, { questionId, answer }),
    saveAnswer: (examId, questionId, answer) => apiClient.post(`/exams/${examId}/answers/save`, { questionId, answer }),
    
    // Timer
    getTimer: (examId) => apiClient.get(`/exams/${examId}/timer`),
    
    // Submit
    submitExam: (examId) => apiClient.post(`/exams/${examId}/submit`),
    
    // Results
    getResult: (examId) => apiClient.get(`/results/${examId}`),
    
    // Device
    updateDeviceStatus: (data) => apiClient.post('/device/status', data),
};

export default apiClient;
