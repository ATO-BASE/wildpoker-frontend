import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Users, Gamepad2, Plus, Eye, Calendar, Settings } from 'lucide-react';
import { Tournament } from '@/lib/types';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { API_BASE_URL } from '@/utils/api';

interface GameRoom {
  id: number;
  tournamentId: number;
  roomMembers: number[];
  roomPassword: string;
  roomState: 'waiting' | 'playing' | 'completed' | 'cancelled';
  createdDate: string;
  createdBy: number;
  maxMembers: number;
  minMembers: number;
  Tournament?: {
    name: string;
    status: string;
    entryFee: string;
    currency: string;
  };
  creator?: {
    id: number;
    username: string;
    avatar?: string;
  };
}



//Game Stage Page component.

const GameStagePage: React.FC = () => {
  const { tournamentId } = useParams<{ tournamentId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, token } = useAuth();
  
  const [tournament, setTournament] = useState<Tournament | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [gameRooms, setGameRooms] = useState<GameRoom[]>([]);
  const [isLoadingRooms, setIsLoadingRooms] = useState(false);
  const [isRefreshingStats, setIsRefreshingStats] = useState(false);
  const [isEnteringLobby, setIsEnteringLobby] = useState(false);
  const [lobbyStatus, setLobbyStatus] = useState<'not_entered' | 'in_lobby' | 'in_room'>('not_entered');

  const fetchRooms = useCallback(async () => {
    if (!tournamentId) return;
    console.log("<<<tournament>>>", tournament);
    // console.log("USECALLBACK TOKEN", token);
    // if(!token)return;
    
    setIsLoadingRooms(true);
    try {
      if (!token) {
        toast.error('Authentication required');
        return;
      }

      const response = await fetch(`${API_BASE_URL}/api/rooms/tournament/${tournamentId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setGameRooms(data.rooms || []);
      } else {
        const errorData = await response.json().catch(() => ({ message: 'Failed to fetch rooms' }));
        console.error('Failed to fetch rooms:', errorData.message);
        toast.error(errorData.message || 'Failed to fetch rooms');
        setGameRooms([]);
      }
    } catch (error) {
      console.error('Error fetching rooms:', error);
      toast.error('Network error while fetching rooms');
      setGameRooms([]);
    } finally {
      setIsLoadingRooms(false);
    }
  }, [tournamentId, token]);

  const enterLobby = useCallback(async () => {
    if (!tournamentId || !token || !user) return;

    setIsEnteringLobby(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/tournaments/${tournamentId}/enter-lobby`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        toast.success(data.message || 'Successfully entered lobby');
        setLobbyStatus('in_lobby');
        // Refresh rooms after entering lobby
        await fetchRooms();
      } else {
        const errorData = await response.json().catch(() => ({ message: 'Failed to enter lobby' }));
        toast.error(errorData.message || 'Failed to enter lobby');
      }
    } catch (error) {
      console.error('Error entering lobby:', error);
      toast.error('Network error while entering lobby');
    } finally {
      setIsEnteringLobby(false);
    }
  }, [tournamentId, token, user, fetchRooms]);

  const triggerRoomCreation = useCallback(async () => {
    if (!tournamentId || !token) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/rooms/tournament/${tournamentId}/trigger-creation`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        toast.success(data.message || 'Room creation triggered');
        // Refresh rooms after triggering
        await fetchRooms();
      } else {
        const errorData = await response.json().catch(() => ({ message: 'Failed to trigger room creation' }));
        toast.error(errorData.message || 'Failed to trigger room creation');
      }
    } catch (error) {
      console.error('Error triggering room creation:', error);
      toast.error('Network error while triggering room creation');
    }
  }, [tournamentId, token, fetchRooms]);

  const fetchTournamentDetails = useCallback(async () => {
    if (!tournamentId || !token) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/tournaments/${tournamentId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setTournament(data);
      } else {
        console.error('Failed to fetch tournament details');
      }
    } catch (error) {
      console.error('Error fetching tournament details:', error);
    }
  }, [tournamentId, token]);

  useEffect(() => {
    // Check if user is authenticated
    if (!token) {
      toast.error('Please log in to access this page');
      navigate('/login');
      return;
    }

    // Get tournament data from navigation state or fetch it
    if (location.state?.tournament) {
      setTournament(location.state.tournament);
      setIsLoading(false);
      // Fetch rooms from backend
      fetchRooms();
      // Fetch detailed tournament data with registrations
      fetchTournamentDetails();
    } else {
      // If no state, redirect back to tournaments
      navigate('/tournaments');
    }
  }, [location.state, navigate, token, fetchRooms, fetchTournamentDetails]);





  const handleJoinRoom = async (room: GameRoom) => {
    if (room.roomState === 'playing' || room.roomState === 'completed' || room.roomState === 'cancelled') {
      toast.error('This room is not accepting new members');
      return;
    }
    
    if (room.roomMembers.length >= room.maxMembers) {
      toast.error('This room is full');
      return;
    }

    // Show password prompt
    const password = prompt('Enter room password:');
    if (!password) return;

    try {
      if (!token) {
        toast.error('Authentication required');
        return;
      }

      const response = await fetch(`${API_BASE_URL}/api/rooms/${room.id}/join`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ password })
      });

      if (response.ok) {
        const data = await response.json();
        toast.success('Successfully joined room!');
        
        // Redirect to the game page
        navigate(`/game/${room.id}`, { 
          state: { 
            room: room,
            tournament: tournament,
            isCreator: false
          } 
        });
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to join room');
      }
    } catch (error) {
      console.error('Error joining room:', error);
      toast.error('Failed to join room');
    }
  };

  const handlePreviewRoom = (room: GameRoom) => {
    toast.info(`Previewing room ${room.id}`);
    // Here you would implement the preview logic
  };

  const getStatusBadgeVariant = (room: GameRoom) => {
    if (room.roomMembers.length >= room.maxMembers) {
      return 'destructive';
    }
    
    switch (room.roomState) {
      case 'waiting':
        return 'default';
      case 'playing':
        return 'secondary';
      case 'completed':
        return 'outline';
      case 'cancelled':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const getStatusText = (room: GameRoom) => {
    if (room.roomMembers.length >= room.maxMembers) {
      return 'Room Full';
    }
    
    switch (room.roomState) {
      case 'waiting':
        return 'Waiting for Players';
      case 'playing':
        return 'Game in Progress';
      case 'completed':
        return 'Game Completed';
      case 'cancelled':
        return 'Room Cancelled';
      default:
        return 'Unknown';
    }
  };


  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!tournament) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <div className="text-destructive text-center">Tournament not found</div>
          </CardContent>
        </Card>
      </div>
    );
  }

    return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar - Tournament Information */}
      <div className="w-80 bg-card border-r border-border overflow-y-auto">
        {/* Sidebar Header */}
        <div className="p-6 border-b border-border">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/tournaments')}
            className="w-full mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Tournaments
          </Button>
          
          {/* Tournament Banner */}
          <div className="relative mb-4">
            <img
              src={API_BASE_URL + '/' + tournament.banner}
              alt="Tournament Banner"
              className="w-full h-32 object-cover rounded-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg" />
            <div className="absolute bottom-3 left-3 text-white">
              <h2 className="text-xl font-bold">{tournament.name}</h2>
            </div>
            {/* Status Badge - Top Right */}
            <div className="absolute top-3 right-3">
              <Badge variant="destructive" className="text-xs px-2 py-1">
                Running
              </Badge>
            </div>
          </div>
        </div>

        {/* Tournament Statistics */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Tournament Statistics</h3>
            <Button
              variant="outline"
              size="sm"
              onClick={async () => {
                setIsRefreshingStats(true);
                await Promise.all([fetchRooms(), fetchTournamentDetails()]);
                setIsRefreshingStats(false);
              }}
              className="h-8 w-8 p-0"
              disabled={isRefreshingStats}
              title="Refresh statistics"
            >
              {isRefreshingStats ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </Button>
          </div>
          
          {/* Participants Count */}
          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
            <Users className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Participants</p>
              <p className="text-2xl font-bold">{tournament.Registrations?.length || 0}</p>
            </div>
          </div>
          
          {/* Game Rooms Count */}
          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
            <Gamepad2 className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Game Rooms</p>
              <p className="text-2xl font-bold">{gameRooms.length}</p>
            </div>
          </div>
          
          {/* Prize Pool Calculation */}
          <div className="flex items-center gap-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
            <Calendar className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Prize Pool</p>
              <p className="text-2xl font-bold text-primary">
                {(() => {
                  const participants = tournament.Registrations?.length || 0;
                  const entryFee = parseFloat(tournament.entryFee || '0');
                  const totalPool = participants * entryFee;
                  return `${totalPool.toFixed(2)} ${tournament.currency || 'USDT'}`;
                })()}
              </p>
              <p className="text-xs text-muted-foreground">
                {tournament.Registrations?.length || 0} × {tournament.entryFee} {tournament.currency || 'USDT'}
              </p>
            </div>
          </div>

          {/* Enter Lobby Button */}
          {lobbyStatus === 'not_entered' && (
            <Button
              onClick={enterLobby}
              disabled={isEnteringLobby}
              className="w-full"
              size="lg"
            >
              {isEnteringLobby ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Entering Lobby...
                </>
              ) : (
                <>
                  <Gamepad2 className="h-4 w-4 mr-2" />
                  Enter Lobby
                </>
              )}
            </Button>
          )}

          {/* Lobby Status */}
          {lobbyStatus === 'in_lobby' && (
            <div className="flex items-center gap-3 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <div>
                <p className="text-sm text-green-600 font-medium">In Lobby</p>
                <p className="text-xs text-muted-foreground">Waiting for game rooms to be created...</p>
              </div>
            </div>
          )}

          {/* Debug Button for Testing */}
          <Button
            onClick={triggerRoomCreation}
            variant="outline"
            className="w-full"
            size="sm"
          >
            🔧 Trigger Room Creation (Debug)
          </Button>
        </div>

      </div>

      {/* Right Side - Game Rooms */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-primary mb-2">Game Stage</h1>
            <p className="text-muted-foreground">Create or join game rooms to start playing</p>
          </div>

          {/* Game Rooms Grid */}
          {isLoadingRooms ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gameRooms.map((room) => (
              <Card key={room.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                {/* Room Header with Tournament Banner */}
                <div className="relative h-24 bg-gradient-to-r from-primary/20 to-secondary/20">
                  
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-secondary/40" />
                  <div className="absolute top-3 left-3 right-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg text-white drop-shadow-lg">
                          Room #{tournamentId}-{room.id.toString().padStart(3, '0')}
                        </CardTitle>
                        <p className="text-sm text-white/90 drop-shadow-lg">
                          {room.roomMembers.length} / {room.maxMembers} players
                        </p>
                      </div>
                      <Badge variant={getStatusBadgeVariant(room)}>
                        {getStatusText(room)}
                      </Badge>
                    </div>
                  </div>
                </div>
                <CardContent className="pt-4">
                  <div className="space-y-4">
                    {/* Room Stats */}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Players:</span>
                      <span className="font-medium">
                        {room.roomMembers.length} / {room.maxMembers}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Created:</span>
                      <span className="font-medium">
                        {new Date(room.createdDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    {room.roomPassword && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Settings className="h-3 w-3" />
                        Password Protected
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => handlePreviewRoom(room)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Preview
                      </Button>
                      {room.roomMembers.includes(Number(user?.id) || 0) ? (
                        <Button
                          size="sm"
                          className="flex-1"
                          onClick={() => navigate(`/game/${room.id}`, { 
                            state: { 
                              room: room,
                              tournament: tournament,
                              isCreator: room.createdBy === Number(user?.id)
                            } 
                          })}
                        >
                          <Gamepad2 className="h-4 w-4 mr-2" />
                          Join Game
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          className="flex-1"
                          disabled={room.roomMembers.length >= room.maxMembers || room.roomState !== 'waiting'}
                          onClick={() => handleJoinRoom(room)}
                        >
                          <Gamepad2 className="h-4 w-4 mr-2" />
                          {room.roomMembers.length >= room.maxMembers ? 'Full' : 'Join'}
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoadingRooms && gameRooms.length === 0 && (
            <Card className="text-center py-12">
              <CardContent>
                <Gamepad2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Game Rooms Yet</h3>
                <p className="text-muted-foreground mb-4">
                  No game rooms are available at the moment.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameStagePage;
