import { type VariantProps } from "class-variance-authority";
import { badgeVariants } from "@/components/ui/badge";
import { isBefore, addMinutes, addHours } from 'date-fns';
import { BaseTournament, Tournament } from "./types";
import { parseTournamentStartTime } from "./dateUtils";

// Define tournament status constants for consistency
export const TOURNAMENT_STATUS = {
  REGISTERING: 'Registering',
  LATE_REG: 'Late Reg', 
  RUNNING: 'Running',
  FINISHED: 'Finished',
  CANCELLED: 'Cancelled'
} as const;

export type TournamentStatus = typeof TOURNAMENT_STATUS[keyof typeof TOURNAMENT_STATUS];

export const getTournamentStatusVariant = (dynamicStatus: string): VariantProps<typeof badgeVariants>['variant'] => {
  switch(dynamicStatus) {
    case TOURNAMENT_STATUS.REGISTERING:
      return 'default';
    case TOURNAMENT_STATUS.LATE_REG:
      return 'warning';
    case TOURNAMENT_STATUS.RUNNING:
      return 'destructive';
    case TOURNAMENT_STATUS.FINISHED:
      return 'secondary';
    case TOURNAMENT_STATUS.CANCELLED:
      return 'outline';
    default:
      return 'secondary';
  }
};

const LATE_REG_DURATION_MINUTES = 15; // Default fallback

type InputTournament = BaseTournament & { parsedStartTime?: Date | null };

export const calculateTournamentDynamicState = (tournament: InputTournament, now: Date): Tournament => {
  // Use existing parsedStartTime if available, otherwise parse it.
  const parsedStartTime = tournament.parsedStartTime ?? parseTournamentStartTime(tournament.startsAt);
  
  // Use tournament's lateRegMin if available, otherwise use default
  const lateRegDuration = tournament.lateRegMin || LATE_REG_DURATION_MINUTES;

  const isStarted = parsedStartTime && isBefore(parsedStartTime, now);
  const lateRegEndDate = parsedStartTime ? addMinutes(parsedStartTime, lateRegDuration) : null;
  const isLateRegOver = lateRegEndDate ? isBefore(lateRegEndDate, now) : false;
  const tournamentEndDate = parsedStartTime ? addHours(parsedStartTime, tournament.durationHours) : null;
  const isFinished = tournamentEndDate ? isBefore(tournamentEndDate, now) : false;

  // Calculate if tournament is in "Enter Lobby" period (from start time to end time)
  const canEnterLobby = parsedStartTime && tournamentEndDate && 
    !isBefore(now, parsedStartTime) && !isBefore(tournamentEndDate, now);

  // Debug logging for tournament timing (only in development)
  if (process.env.NODE_ENV === 'development' && parsedStartTime && tournamentEndDate) {
    // console.log(`🏁 Tournament ${tournament.name}:`, {
    //   startTime: parsedStartTime.toISOString(),
    //   endTime: tournamentEndDate.toISOString(),
    //   currentTime: now.toISOString(),
    //   canEnterLobby,
    //   isStarted: !isBefore(now, parsedStartTime),
    //   isFinished: isBefore(tournamentEndDate, now)
    // });
  }

  let dynamicStatus: TournamentStatus;
  if (isFinished) {
    dynamicStatus = TOURNAMENT_STATUS.FINISHED;
  } else if (isLateRegOver) {
    dynamicStatus = TOURNAMENT_STATUS.RUNNING;
  } else if (isStarted) {
    dynamicStatus = TOURNAMENT_STATUS.LATE_REG;
  } else {
    // Tournament hasn't started yet - show as Registering
    dynamicStatus = TOURNAMENT_STATUS.REGISTERING;
  }

  return {
    ...tournament,
    parsedStartTime,
    dynamicStatus,
    lateRegEndDate,
    canEnterLobby,
  };
};

// Helper function to check if tournament is in a specific status
export const isTournamentInStatus = (tournament: Tournament, status: TournamentStatus): boolean => {
  return tournament.dynamicStatus === status;
};

// Helper function to check if user can perform actions on tournament
export const canUserPerformAction = (tournament: Tournament, user: unknown): {
  canRegister: boolean;
  canUnregister: boolean;
  canJoin: boolean;
  canViewResults: boolean;
  reason?: string;
} => {
  if (!user) {
    return { canRegister: false, canUnregister: false, canJoin: false, canViewResults: false, reason: 'User not logged in' };
  }

  const isRegistered = tournament.isRegistered;
  const isRegistering = isTournamentInStatus(tournament, TOURNAMENT_STATUS.REGISTERING);
  const isLateReg = isTournamentInStatus(tournament, TOURNAMENT_STATUS.LATE_REG);
  const isRunning = isTournamentInStatus(tournament, TOURNAMENT_STATUS.RUNNING);
  const isFinished = isTournamentInStatus(tournament, TOURNAMENT_STATUS.FINISHED);

  // Check if we're within the 15-minute late registration window
  const now = new Date();
  const startTime = tournament.parsedStartTime;
  const lateRegEndTime = tournament.lateRegEndDate;
  const isWithinLateRegWindow = startTime && lateRegEndTime && 
    now >= startTime && now <= lateRegEndTime;

  // User can join lobby when tournament is running/active AND they are registered
  // This includes both late registration period and full running period
  const canJoinLobby = isRegistered && (isLateReg || isRunning);

  // User can view results when tournament is finished
  const canViewResults = isFinished;

  return {
    canRegister: isRegistering && !isRegistered,
    canUnregister: isRegistering && isRegistered,
    canJoin: canJoinLobby,
    canViewResults: canViewResults,
    reason: isFinished ? 'Tournament has finished' : 
            (isLateReg || isRunning) && !isRegistered ? 'Must be registered to join' :
            isRegistering && isRegistered ? 'Already registered' : undefined
  };
};