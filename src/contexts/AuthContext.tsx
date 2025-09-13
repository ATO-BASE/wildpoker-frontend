import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom'
import { API_BASE_URL, authAPI, userAPI } from '@/utils/api';
import axios from 'axios';
import { toast } from 'sonner';

// In a real app, you would define these types based on your API response
// and likely move them to a central types file.
export interface User {
    id: string;
    username: string;
    firstName: string;
    country: string;
    email: string;
    balance: number;
    ticket: number;
    registeredTournamentIds: string[];
    avatar?: string;
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (data: any) => Promise<void>;
    register: (data: any) => Promise<void>;
    verifyEmail: (email: string, code: string) => Promise<void>;
    updateUser: (data: Partial<Pick<User, 'firstName' | 'country'>>) => Promise<void>;
    updateWalletBalance: (amount: number) => Promise<void>;
    updateAvatar: (avatarFile: File) => Promise<void>;
    changePassword: (data: { currentPassword: string, newPassword: string }) => Promise<void>;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);


export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        try {
            const storedToken = localStorage.getItem('authToken');
            const storedUserJSON = localStorage.getItem('authUser');
            if (storedToken && storedUserJSON) {
                const storedUser = JSON.parse(storedUserJSON) as User;

                // Ensure avatarUrl exists for users stored before this feature was added
                if (!storedUser.avatar) {
                    storedUser.avatar = '/placeholder.svg';
                    localStorage.setItem('authUser', JSON.stringify(storedUser));
                }

                setToken(storedToken);
                setUser(storedUser);
            }
        } catch (error) {
            console.error("Failed to parse auth user from localStorage", error);
            localStorage.removeItem('authToken');
            localStorage.removeItem('authUser');
        }
        setIsLoading(false);
    }, []);

    const handleAuthSuccess = (userData: User, userToken: string) => {
        localStorage.setItem('authToken', userToken);
        localStorage.setItem('authUser', JSON.stringify(userData));
        setUser(userData);
        setToken(userToken);
        navigate('/dashboard');
    };

    const login = async (data: any) => {
        const { token, user } = await authAPI.login(data.email, data.password);
        handleAuthSuccess(user, token);
    };

    const register = async (data: any) => {
        try {
            await authAPI.register(data);
        } catch (error: any) {
            throw error.response?.data || error;
        }
    };

    const verifyEmail = async (email: string, code: string) => {
        setIsLoading(true);
        try {
            await authAPI.verifyEmail(email, code);
        } catch (error: any) {
            throw new Error(error.response?.data?.message || 'Email verification failed');
        } finally {
            setIsLoading(false);
        }
    };

    const updateUser = async (data: Partial<Pick<User, 'firstName' | 'country'>>) => {
        if (!user) {
            throw new Error("You must be logged in to update your profile.");
        }
        // In a real app, you'd make an API call here to your backend.
        const response = await userAPI.updateProfile(data);
        const updatedUserFromServer = response.user;

        const updatedUser: User = {
            ...user,
            firstName: updatedUserFromServer.firstName,
            country: updatedUserFromServer.country,
        };
        localStorage.setItem('authUser', JSON.stringify(updatedUser));
        setUser(updatedUser);
    };

    const changePassword = async (data: { currentPassword: string, newPassword: string }) => {
        const response = await axios.put(`${API_BASE_URL}/api/users/change-password`, data, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        toast.success(response.data.message);
    }

    const updateWalletBalance = useCallback(async (amount: number) => {
        if (!user || !token) {
            throw new Error("You must be logged in to update your wallet.");
        }

        try {
            let response;
            amount > 0 ? response = await userAPI.deposit(amount, 'USDT') : response = await userAPI.withdraw(-amount, 'USDT');

            const newBalance = response.newBalance;
            const updatedUser = { ...user, balance: parseFloat(newBalance) };
            localStorage.setItem('authUser', JSON.stringify(updatedUser));
            setUser(updatedUser);
        } catch (error: any) {
            throw error.response?.data || error;
        }
    }, [user, token]);

    const updateAvatar = useCallback(async (avatarFile: File) => {
        if (!token) {
            throw new Error("You must be logged in to update your avatar.");
        }

        const response = await userAPI.updateAvatar(avatarFile);

        const newAvatarPath = response.avatar;

        if (user) {

            const newAvatarUrl = newAvatarPath ? `${API_BASE_URL}${newAvatarPath}` : '/placeholder.svg';
            const updatedUser = { ...user, avatar: newAvatarUrl };
            setUser(updatedUser);
            localStorage.setItem('authUser', JSON.stringify(updatedUser));
        }
    }, [token, user]);

    const logout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('authUser');
        setUser(null);
        setToken(null);
        navigate('/');
    };
    const contextValue = useMemo(() => ({
        user,
        token,
        login,
        register,
        verifyEmail,
        logout,
        isLoading,
        updateUser,
        updateWalletBalance,
        updateAvatar,
        changePassword
    }), [
        user,
        token,
        login,
        register,
        verifyEmail,
        logout,
        isLoading,
        updateUser,
        updateWalletBalance,
        updateAvatar,
        changePassword
    ]);

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
