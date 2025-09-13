import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { io, Socket } from 'socket.io-client';
import { API_BASE_URL } from '@/utils/api';
import { useAuth } from '@/contexts/AuthContext';

interface RoomUpdateData {
  tournamentId: number;
  rooms: Array<{
    id: number;
    roomId: string;
    roomMembers: number[];
    roomState: string;
    maxMembers: number;
    minMembers: number;
    createdDate: string;
    creator?: {
      id: number;
      username: string;
      firstName: string;
    };
  }>;
  totalRegisteredPlayers: number;
  totalRooms: number;
}

export const useRoomWebSocket = (tournamentId?: number) => {
  const queryClient = useQueryClient();
  const { user, token } = useAuth();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!user || !token || !tournamentId) return;

    // Initialize socket connection
    const socket: Socket = io(API_BASE_URL, {
      auth: { token },
      transports: ['websocket'],
    });

    socketRef.current = socket;

    // Listen for room updates
    socket.on('tournament:roomsUpdate', (data: RoomUpdateData) => {
      console.log('🏠 Received room update:', data);
      
      // Update tournament rooms cache
      queryClient.setQueryData(['tournament-rooms', tournamentId], (oldData: any) => {
        return {
          ...oldData,
          rooms: data.rooms,
          totalRegisteredPlayers: data.totalRegisteredPlayers,
          totalRooms: data.totalRooms
        };
      });

      // Update tournament room stats cache
      queryClient.setQueryData(['tournament-room-stats', tournamentId], (oldData: any) => {
        return {
          ...oldData,
          stats: {
            totalRooms: data.totalRooms,
            activeRooms: data.rooms.filter(r => r.roomState === 'playing').length,
            totalPlayers: data.totalRegisteredPlayers,
            averagePlayersPerRoom: data.totalRooms > 0 ? data.totalRegisteredPlayers / data.totalRooms : 0,
            rooms: data.rooms.map(room => ({
              id: room.id,
              roomId: room.roomId,
              playerCount: room.roomMembers.length,
              maxPlayers: room.maxMembers,
              state: room.roomState
            }))
          }
        };
      });

      // Invalidate related queries to trigger refetch
      queryClient.invalidateQueries({ 
        queryKey: ['tournament-rooms', tournamentId] 
      });
      queryClient.invalidateQueries({ 
        queryKey: ['tournament-room-stats', tournamentId] 
      });
    });

    // Listen for specific tournament room updates
    socket.on('roomsUpdate', (data: RoomUpdateData) => {
      if (data.tournamentId === tournamentId) {
        console.log('🏠 Received specific tournament room update:', data);
        
        // Update caches with the same logic as above
        queryClient.setQueryData(['tournament-rooms', tournamentId], (oldData: any) => {
          return {
            ...oldData,
            rooms: data.rooms,
            totalRegisteredPlayers: data.totalRegisteredPlayers,
            totalRooms: data.totalRooms
          };
        });

        queryClient.invalidateQueries({ 
          queryKey: ['tournament-rooms', tournamentId] 
        });
        queryClient.invalidateQueries({ 
          queryKey: ['tournament-room-stats', tournamentId] 
        });
      }
    });

    // Handle connection errors
    socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });

    socket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [user, token, tournamentId, queryClient]);

  return {
    socket: socketRef.current,
    isConnected: socketRef.current?.connected || false
  };
};


