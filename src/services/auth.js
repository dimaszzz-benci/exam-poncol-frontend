class AuthService {
    constructor() {
        this.storageKey = 'exam_poncol_auth';
        this.userKey = 'exam_poncol_user';
    }
    
    login(nisn, password) {
        // TODO: Call API
        const mockToken = 'mock_token_' + Date.now();
        const mockUser = {
            id: 1,
            name: 'DANANG PRAKOSO',
            nisn: nisn,
            class: 'XI RPL 1',
            device: 'ASUS-X409FA',
            room: 'RUANG-14',
            verified: true
        };
        
        localStorage.setItem(this.storageKey, mockToken);
        localStorage.setItem(this.userKey, JSON.stringify(mockUser));
        
        return { success: true, user: mockUser };
    }
    
    submitToken(token) {
        // TODO: Call API
        const mockSession = {
            sessionId: 'session_' + Date.now(),
            startTime: new Date(),
            verified: true
        };
        
        localStorage.setItem('exam_session', JSON.stringify(mockSession));
        return { success: true, session: mockSession };
    }
    
    logout() {
        localStorage.removeItem(this.storageKey);
        localStorage.removeItem(this.userKey);
        localStorage.removeItem('exam_session');
    }
    
    isAuthenticated() {
        return !!localStorage.getItem(this.storageKey);
    }
    
    getCurrentUser() {
        const user = localStorage.getItem(this.userKey);
        return user ? JSON.parse(user) : null;
    }
    
    getToken() {
        return localStorage.getItem(this.storageKey);
    }
}

export const authService = new AuthService();
