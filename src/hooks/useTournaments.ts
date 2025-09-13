import { useState, useMemo, useRef } from "react";
import { Tournament } from "@/lib/types";
import { useNow } from "./useNow";
import { parseTournamentStartTime } from "@/lib/dateUtils";
import { calculateTournamentDynamicState, TOURNAMENT_STATUS } from "@/lib/tournamentUtils";
import { useQuery } from '@tanstack/react-query';
import { tournamentAPI } from "@/utils/api";
import { toast } from "sonner";

// Define proper types for API response
interface TournamentAPIResponse {
  id: number;
  name: string;
  gameType?: string;
  entryFee: string;
  pool: string;
  startsAt: string;
  status: string;
  duration?: number;
  players?: unknown[];
  maxPlayers?: number;
  isRegistered?: boolean;
  lateRegMin?: number;
  Registrations?: unknown[];
  banner?: string;
  currency?: string;
  startingStack?: number;
}

export const useTournaments = (searchTerm: string, gameFilter: string, statusFilter: string) => {
  const now = useNow();
  const previousTournamentsRef = useRef<Tournament[]>([]);

  const { data: tournaments = [], isLoading, isError, error } = useQuery<Tournament[]>({
    queryKey: ['tournaments'],
    queryFn: async () => {
      // console.log('🔍 Fetching tournaments...');
      try {
        const data: TournamentAPIResponse[] = await tournamentAPI.getAllTournaments();
        // console.log('✅ Tournaments fetched successfully:', data);
        
        const processedData: Tournament[] = data.map((t: TournamentAPIResponse) => ({
          ...t,
          id: t.id ?? 0,
          name: t.name ?? '',
          gameType: t.gameType ?? '',
          buyIn: t.entryFee?.toString() ?? "0",
          prizePool: t.pool?.toString() ?? "0",
          startTime: t.startsAt ?? 'Upcoming',
          status: t.status ?? 'Upcoming',
          durationHours: t.duration ?? 2,
          players: t.players ?? [],
          maxPlayers: t.maxPlayers ?? 0,
          isRegistered: t.isRegistered ?? false,
          lateRegMin: t.lateRegMin ?? 15,
          Registrations: t.Registrations ?? [],
          banner: t.banner ?? '',
          currency: t.currency ?? 'USDT',
          startingStack: t.startingStack ?? 0,
        }));
        
        // console.log('🔄 Processed tournaments:', processedData);
        return processedData as Tournament[];
      } catch (error) {
        console.error('❌ Error fetching tournaments:', error);
        throw error;
      }
    },
    refetchInterval: 30000, // Poll every 30 seconds for real-time updates
    refetchIntervalInBackground: true,
    staleTime: 10000, // Consider data fresh for 10 seconds
    retry: 3, // Retry failed requests 3 times
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Exponential backoff
  });

  // Handle tournament status changes with improved notifications
  useMemo(() => {
    if (previousTournamentsRef.current.length > 0 && tournaments.length > 0) {
      tournaments.forEach((tournament) => {
        const previousTournament = previousTournamentsRef.current.find(t => t.id === tournament.id);
        if (previousTournament && previousTournament.status !== tournament.status) {
          const statusChange = {
            from: previousTournament.status,
            to: tournament.status
          };

          // Only show notifications for meaningful status changes
          if (statusChange.to === TOURNAMENT_STATUS.RUNNING) {
            toast.success(`🎮 ${tournament.name} is now running!`, {
              description: "The tournament has started. Click 'Enter Lobby' to join the game.",
              duration: 10000,
            });
          } else if (statusChange.to === TOURNAMENT_STATUS.REGISTERING) {
            toast.info(`📝 ${tournament.name} is now open for registration!`, {
              description: "You can now register for this tournament.",
              duration: 8000,
            });
          } else if (statusChange.to === TOURNAMENT_STATUS.FINISHED) {
            toast.info(`🏆 ${tournament.name} has finished!`, {
              description: "Check the results to see who won.",
              duration: 8000,
            });
          }
        }
      });
    }
    previousTournamentsRef.current = tournaments;
  }, [tournaments]);

  const tournamentsWithParsedTime = useMemo(() =>
    tournaments.map(t => ({
      ...t,
      parsedStartTime: parseTournamentStartTime(t.startsAt)
    })),
    [tournaments]
  );

  const processedTournaments = useMemo(() => {
    console.log('🔄 Processing tournaments:', tournamentsWithParsedTime.length);
    const processed = tournamentsWithParsedTime.map(tournament => {
      const result = calculateTournamentDynamicState(tournament, now);
      return result;
    });
    return processed;
  }, [tournamentsWithParsedTime, now]);

  const filteredTournaments = useMemo(() =>
    processedTournaments.filter((tournament) => {
      const searchMatch = tournament.name.toLowerCase().includes(searchTerm.toLowerCase());
      const gameFilterMatch = gameFilter === 'all' || (tournament as Tournament & { gameType?: string }).gameType === gameFilter;
      const statusFilterMatch = (() => {
        if (statusFilter === 'all') return true;
        if (statusFilter === 'active') return tournament.dynamicStatus !== TOURNAMENT_STATUS.FINISHED;
        return tournament.dynamicStatus === statusFilter;
      })();

      return searchMatch && gameFilterMatch && statusFilterMatch;
    }),
    [searchTerm, gameFilter, statusFilter, processedTournaments]
  );


  return {
    tournaments: filteredTournaments,
    isLoading,
    isError,
    error
  };
};