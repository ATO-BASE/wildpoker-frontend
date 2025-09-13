import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

// Create axios instance with base configuration
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add request interceptor to include auth token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Add response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Handle unauthorized access
            localStorage.removeItem('authToken');
        }
        return Promise.reject(error);
    }
);

export const authAPI = {
    login: async (email: string, password: string) => {
        const response = await api.post('/api/auth/login', { email, password });
        return response.data;
    },

    register: async (userData: Record<string, unknown>) => {
        const response = await api.post('/api/auth/register', userData);
        return response.data;
    },

    verifyEmail: async (email: string, code: string) => {
        const response = await api.post('/api/admin/verify-email', { email, code });
        return response.data;
    },
}

export const userAPI = {
    getProfile: async () => {
        const response = await api.get('/api/users/profile');
        return response.data;
    },

    getDashboard: async () => {
        const response = await api.get('/api/users/dashboard');
        return response.data;
    },

    deposit: async (amount: number, currency: string) => {
        const response = await api.post('/api/users/wallet/deposit', { amount, currency });
        return response.data;
    },

    withdraw: async (amount: number, currency: string) => {
        const response = await api.post('/api/users/wallet/withdraw', { amount, currency });
        return response.data;
    },

    updateProfile: async (userData: Record<string, unknown>) => {
        const response = await api.put('/api/users/profile', userData);
        return response.data;
    },

    updateAvatar: async (file: File) => {
        const formData = new FormData();
        formData.append('avatar', file)
        const response = await api.put('/api/users/avatar', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

}

export const tournamentAPI = {
    getAllTournaments: async () => {
        console.log('🌐 Making API call to /api/users/tournaments');
        const token = localStorage.getItem('authToken');
        console.log('🔑 Auth token exists:', !!token);
        try {
            const response = await api.get('/api/users/tournaments');
            console.log('✅ API response:', response.data);
            return response.data;
        } catch (error) {
            console.error('❌ API error:', error);
            throw error;
        }
    },

    getTournamentById: async (id: string | number) => {
        const response = await api.get(`/api/users/tournaments/${id}`);
        return response.data;
    },

    registerForTournament: async (tournamentId: string, userResultBalance: number) => {
        const response = await api.post(`/api/users/tournaments/${tournamentId}/register`, { userResultBalance });
        return response.data;
    },

    unregisterFromTournament: async (tournamentId: string) => {
        const response = await api.delete(`/api/users/tournaments/${tournamentId}/register`);
        return response.data;
    }
}

export const roomAPI = {
    searchRooms: async (searchTerm: string, tournamentId?: number) => {
        const url = `/api/rooms/search?searchTerm=${searchTerm}${tournamentId ? `&tournamentId=${tournamentId}` : ''}`;
        const response = await api.get(url);
        return response.data;
    },

    getTournamentRooms: async (tournamentId: number) => {
        const response = await api.get(`/api/rooms/tournament/${tournamentId}`);
        return response.data;
    },

    getTournamentRoomStats: async (tournamentId: number) => {
        const response = await api.get(`/api/rooms/tournament/${tournamentId}/stats`);
        return response.data;
    },

    startTournamentMonitoring: async (tournamentId: number) => {
        const response = await api.post(`/api/rooms/tournament/${tournamentId}/start-monitoring`);
        return response.data;
    },

    stopTournamentMonitoring: async (tournamentId: number) => {
        const response = await api.post(`/api/rooms/tournament/${tournamentId}/stop-monitoring`);
        return response.data;
    },

    triggerRoomCreation: async (tournamentId: number) => {
        const response = await api.post(`/api/rooms/tournament/${tournamentId}/trigger-creation`);
        return response.data;
    },

    getRoomDetails: async (roomId: number) => {
        const response = await api.get(`/api/rooms/${roomId}`);
        return response.data;
    },

    joinRoom: async (roomId: number, password: string) => {
        const response = await api.post(`/api/rooms/${roomId}/join`, { password });
        return response.data;
    },

    leaveRoom: async (roomId: number) => {
        const response = await api.post(`/api/rooms/${roomId}/leave`);
        return response.data;
    }
}