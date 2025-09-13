import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { io, Socket } from 'socket.io-client';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { TOURNAMENT_STATUS } from '@/lib/tournamentUtils';
import { API_BASE_URL } from '@/utils/api';

interface TournamentUpdate {
  tournamentId: number;
  status: string;
  playerCount: number;
  prizePool: number;
  message?: string;
}

export const useTournamentWebSocket = () => {
  const queryClient = useQueryClient();
  const { user, token } = useAuth();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!user || !token) return;

    // Initialize socket connection
    const socket = io(API_BASE_URL, {
      auth: { token },
      transports: ['websocket'],
    });

    socketRef.current = socket;

    // Tournament status updates
    socket.on('tournament:statusUpdate', (data: TournamentUpdate) => {
      console.log('Tournament status update:', data);
      
      // Invalidate tournament queries to trigger refetch
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
      
      // Show notification for status changes
      if (data.message) {
        toast.info(data.message, {
          duration: 5000,
        });
      }
    });

    // Tournament registration updates
    socket.on('tournament:registrationUpdate', (data: { tournamentId: number; playerCount: number }) => {
      console.log('Tournament registration update:', data);
      
      // Update specific tournament data
      queryClient.setQueryData(['tournament', data.tournamentId], (oldData: unknown) => {
        if (oldData && typeof oldData === 'object') {
          return {
            ...(oldData as Record<string, unknown>),
            Registrations: Array.from({ length: data.playerCount }, (_, i) => ({ id: i + 1 }))
          };
        }
        return oldData;
      });
      
      // Also invalidate tournaments list
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
    });

    // Tournament creation notification
    socket.on('tournament:created', (data: { tournamentId: number; tournamentName: string }) => {
      toast.info(`🎯 New Tournament Created!`, {
        description: `${data.tournamentName} is now open for registration.`,
        duration: 8000,
      });
      
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
    });

    // Tournament start notifications
    socket.on('tournament:started', (data: { tournamentId: number; tournamentName: string }) => {
      toast.success(`🎮 ${data.tournamentName} has started!`, {
        description: "Click 'Enter Lobby' to join the game.",
        duration: 10000,
      });
      
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
    });

    // Tournament reminder notifications
    socket.on('tournament:reminder', (data: { 
      tournamentId: number; 
      tournamentName: string; 
      timeRemaining: string;
      type: '1day' | '1hour' | '15min' | 'start';
    }) => {
      const getReminderMessage = (type: string) => {
        switch (type) {
          case '1day': return `📅 ${data.tournamentName} starts in 1 day!`;
          case '1hour': return `⏰ ${data.tournamentName} starts in 1 hour!`;
          case '15min': return `🚨 ${data.tournamentName} starts in 15 minutes!`;
          case 'start': return `🎮 ${data.tournamentName} is starting now!`;
          default: return `${data.tournamentName} reminder`;
        }
      };

      toast.info(getReminderMessage(data.type), {
        description: `Time remaining: ${data.timeRemaining}`,
        duration: 10000,
      });
      
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
    });

    // Tournament end notifications
    socket.on('tournament:ended', (data: { tournamentId: number; tournamentName: string; winner?: string }) => {
      toast.info(`🏆 ${data.tournamentName} has finished!`, {
        description: data.winner ? `Winner: ${data.winner}` : "Click 'Finished' to view results.",
        duration: 8000,
      });
      
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
    });

    // Connection status
    socket.on('connect', () => {
      console.log('Connected to tournament WebSocket');
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from tournament WebSocket');
    });

    socket.on('connect_error', (error) => {
      console.error('Tournament WebSocket connection error:', error);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [user, token, queryClient]);

  // Function to manually emit events (if needed)
  const emitTournamentEvent = (event: string, data: unknown) => {
    if (socketRef.current) {
      socketRef.current.emit(event, data);
    }
  };

  return {
    socket: socketRef.current,
    emitTournamentEvent,
  };
};
