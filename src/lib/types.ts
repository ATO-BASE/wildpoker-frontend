export interface User {
  id: string;
  username: string;
  firstName: string;
  country: string;
  email: string;
  role: 'player' | 'admin' | 'staff';
  walletBalance: number;
  avatarUrl?: string;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PrizeStructureItem {
  place: number;
  pct: number;
}

export interface Player {
  id: string;
  username: string;
  avatar?: string;
  country?: string;
  email?: string;
}

export interface Registration {
  id: string;
  userId: string;
  tournamentId: string;
  status: string;
  stack: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUser extends User {
  role: 'admin';
}

export interface BaseTournament {
  id: number;
  name: string;
  theme?: string;
  status: string;
  startsAt: string;
  entryFee: string;
  pool: string;
  currency: string;
  startingStack: number;
  blindspeed: number;
  minPlayers: number;
  maxPlayers?: number;
  lateRegMin: number;
  prizeStructure: PrizeStructureItem[];
  createdBy: number;
  createdAt: string;
  updatedAt: string;
  players?: Player[];
  Registrations?: Registration[];
  creator: User;
  isRegistered: boolean;
  prizePool: string;
  durationHours:number;
  banner:string;
}

export type Tournament = BaseTournament & {
  parsedStartTime: Date | null;
  dynamicStatus: string;
  lateRegEndDate: Date | null;
  canEnterLobby: boolean;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'deposit' | 'withdrawal' | 'tournament_buyin' | 'tournament_prize';
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  description: string;
  createdAt: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  country: string;
}

export type HandHistory = {
  id: string;
  date: string;
  gameType: string;
  stakes: string;
  result: number;
  myHand: string[];
  winningHand?: string[];
  potSize: number;
};

export type CashGame = {
  id: number;
  name: string;
  stakes: string;
  players: string;
  type: string;
  gameType: string;
};

export type SortDirection = "asc" | "desc";

export type TournamentSortKey = 'name' | 'gameType' | 'buyIn' | 'prizePool' | 'startTime' | 'status' | 'players';

export type CashGameSortKey = keyof CashGame;

export interface SortConfig<T> {
  key: T;
  direction: SortDirection;
}
