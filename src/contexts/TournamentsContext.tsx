import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { mockTournaments as initialTournaments } from '@/lib/mockData';
import { toast } from 'sonner';
import { BaseTournament } from '@/lib/types';
import { tournamentAPI } from '@/utils/api';
import { useAuth } from './AuthContext';
import { useQueryClient } from '@tanstack/react-query';

type TournamentData = (typeof initialTournaments)[number];

interface TournamentsContextType {
  tournaments: BaseTournament[];
  registerPlayer: (tournamentId: number, userResultBalance: number) => Promise<void>;
  unregisterPlayer: (tournamentId: number) => Promise<void>;
  isRegistering: boolean;
  isUnregistering: boolean;
}

const TournamentsContext = createContext<TournamentsContextType | undefined>(undefined);

export const TournamentsProvider = ({ children }: { children: ReactNode }) => {
  const [tournaments, setTournaments] = useState<BaseTournament[]>(initialTournaments as unknown as BaseTournament[]);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isUnregistering, setIsUnregistering] = useState(false);
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const registerPlayer = useCallback(async (tournamentId: number, userResultBalance: number) => {
    if (!user) {
      toast.error('You must be logged in to register.');
      throw new Error('User not authenticated');
    }

    setIsRegistering(true);
    try {
      const response = await tournamentAPI.registerForTournament(String(tournamentId), userResultBalance);
      
      // Show success message with remaining balance and tournament pool
      const remainingBalance = response.remainingBalance || '0.00';
      const currency = response.currency || 'USDT';
      const tournamentPool = response.tournamentPool || '0.00';
      
      toast.success(`Successfully registered! Balance: ${remainingBalance} ${currency} | Tournament Pool: ${tournamentPool} ${currency}`, {
        duration: 5000,
      });
      
      // Update user's balance in the context
      if (user) {
        user.balance = parseFloat(remainingBalance);
      }
      
      // Optimize cache invalidation - only invalidate what's necessary
      await queryClient.invalidateQueries({ 
        queryKey: ['tournaments'],
        exact: false // This will invalidate all tournament-related queries
      });
      
    } catch (err: unknown) {
      const error = err as { response?: { data?: { error?: string; message?: string } } };
      const errorMessage = error?.response?.data?.error || 
                          error?.response?.data?.message || 
                          'Registration failed. Please try again.';
      
      toast.error(errorMessage, {
        duration: 5000,
      });
      
      console.error('Registration error:', err);
      throw err; // Re-throw to let the component handle the error
    } finally {
      setIsRegistering(false);
    }
  }, [user, queryClient]);

  const unregisterPlayer = useCallback(async (tournamentId: number) => {
    if (!user) {
      toast.error('You must be logged in to unregister.');
      throw new Error('User not authenticated');
    }

    setIsUnregistering(true);
    try {
      const response = await tournamentAPI.unregisterFromTournament(String(tournamentId));
      
      // Show success message with refunded amount
      const refundedAmount = response.refundedAmount || '0.00';
      const currency = response.currency || 'USDT';
      const remainingBalance = response.remainingBalance || '0.00';
      
      toast.success(`Successfully unregistered! Refunded ${refundedAmount} ${currency}. Remaining balance: ${remainingBalance} ${currency}`, {
        duration: 5000,
      });
      
      // Update user's balance in the context
      if (user) {
        user.balance = parseFloat(remainingBalance);
      }
      
      // Optimize cache invalidation
      await queryClient.invalidateQueries({ 
        queryKey: ['tournaments'],
        exact: false
      });
      
    } catch (err: unknown) {
      const error = err as { response?: { data?: { error?: string; message?: string } } };
      const errorMessage = error?.response?.data?.error || 
                          error?.response?.data?.message || 
                          'Unregistration failed. Please try again.';
      
      toast.error(errorMessage, {
        duration: 5000,
      });
      
      console.error('Unregistration error:', err);
      throw err; // Re-throw to let the component handle the error
    } finally {
      setIsUnregistering(false);
    }
  }, [user, queryClient]);

  return (
    <TournamentsContext.Provider value={{ 
      tournaments, 
      registerPlayer, 
      unregisterPlayer,
      isRegistering,
      isUnregistering
    }}>
      {children}
    </TournamentsContext.Provider>
  );
};

export const useTournamentsData = () => {
  const context = useContext(TournamentsContext);
  if (context === undefined) {
    throw new Error('useTournamentsData must be used within a TournamentsProvider');
  }
  return context;
};