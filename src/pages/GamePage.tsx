import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Users, Gamepad2, Crown, Settings, Play, Pause, Square, RefreshCw } from 'lucide-react';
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

interface Tournament {
  id: number;
  name: string;
  banner?: string;
  entryFee: string;
  prizePool: string;
  maxPlayers: number;
  Registrations: unknown[];
}

const GamePage: React.FC = () => {
  const { roomId } = useParams<{ roomId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, token } = useAuth();
  
  const [room, setRoom] = useState<GameRoom | null>(null);
  const [tournament, setTournament] = useState<Tournament | null>(null);
  const [isCreator, setIsCreator] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [gameState, setGameState] = useState<'waiting' | 'playing' | 'completed' | 'cancelled'>('waiting');
  const [currentPlayer, setCurrentPlayer] = useState<string>('Player 1');
  const [pot, setPot] = useState(0);
  const [currentBet, setCurrentBet] = useState(0);
  const [userState, setUserState] = useState<{
    currentRoomId: number | null;
    currentTournamentId: number | null;
    roomState: string | null;
    tournamentState: string | null;
  } | null>(null);

  useEffect(() => {
    // Get data from navigation state
    if (location.state?.room && location.state?.tournament) {
      setRoom(location.state.room);
      setTournament(location.state.tournament);
      setIsCreator(location.state.isCreator || false);
      setGameState(location.state.room.roomState);
      setIsLoading(false);
    } else {
      // If no state, fetch room data from backend using roomId
      if (roomId && token) {
        fetchRoomData();
      } else {
        navigate('/tournaments');
      }
    }

    // Fetch user state
    if (token) {
      fetchUserState();
    }
  }, [location.state, navigate, roomId, token]);

  const fetchRoomData = async () => {
    if (!roomId || !token) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/rooms/${roomId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setRoom(data.room);
        setGameState(data.room.roomState);
        
        // Fetch tournament data
        const tournamentResponse = await fetch(`${API_BASE_URL}/api/tournaments/${data.room.tournamentId}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (tournamentResponse.ok) {
          const tournamentData = await tournamentResponse.json();
          setTournament(tournamentData.tournament);
        }
        
        setIsCreator(data.room.createdBy === Number(user?.id));
        setIsLoading(false);
      } else {
        toast.error('Room not found');
        navigate('/tournaments');
      }
    } catch (error) {
      console.error('Error fetching room data:', error);
      toast.error('Failed to load room data');
      navigate('/tournaments');
    }
  };

  const fetchUserState = async () => {
    if (!token) return;
    
    try {
    //   const response = await fetch(`${API_BASE_URL}/api/rooms/user/state`, {
    //     headers: {
    //       'Authorization': `Bearer ${token}`,
    //       'Content-Type': 'application/json'
    //     }
    //   });

    //   if (response.ok) {
    //     const data = await response.json();
    //     setUserState(data.userState);
    //   }
    } catch (error) {
      console.error('Error fetching user state:', error);
    }
  };

  const handleLeaveTournament = async () => {
    if (!tournament || !token) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/rooms/tournament/${tournament.id}/leave`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        toast.success('Left tournament successfully');
        navigate('/tournaments');
      } else {
        toast.error('Failed to leave tournament');
      }
    } catch (error) {
      console.error('Error leaving tournament:', error);
      toast.error('Failed to leave tournament');
    }
  };

  const handleStartGame = async () => {
    if (!room || !token) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/rooms/${room.id}/state`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ roomState: 'playing' })
      });

      if (response.ok) {
        setGameState('playing');
        toast.success('Game started!');
      } else {
        toast.error('Failed to start game');
      }
    } catch (error) {
      console.error('Error starting game:', error);
      toast.error('Failed to start game');
    }
  };

  const handleEndGame = async () => {
    if (!room || !token) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/rooms/${room.id}/state`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ roomState: 'completed' })
      });

      if (response.ok) {
        setGameState('completed');
        toast.success('Game ended!');
      } else {
        toast.error('Failed to end game');
      }
    } catch (error) {
      console.error('Error ending game:', error);
      toast.error('Failed to end game');
    }
  };

  const handleLeaveRoom = async () => {
    if (!room || !token) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/rooms/${room.id}/leave`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        toast.success('Left room successfully');
        navigate('/tournaments');
      } else {
        toast.error('Failed to leave room');
      }
    } catch (error) {
      console.error('Error leaving room:', error);
      toast.error('Failed to leave room');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!room || !tournament) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <div className="text-destructive text-center">Room or tournament not found</div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar - Game Info */}
      <div className="w-80 bg-card border-r border-border overflow-y-auto">
        {/* Sidebar Header */}
        <div className="p-6 border-b border-border">
                     <div className="flex gap-2 mb-4">
             <Button
               variant="outline"
               size="sm"
               onClick={() => navigate('/tournaments')}
               className="flex-1"
             >
               <ArrowLeft className="h-4 w-4 mr-2" />
               Back
             </Button>
             <Button
               variant="outline"
               size="sm"
               onClick={fetchRoomData}
               className="flex-1"
             >
               <RefreshCw className="h-4 w-4 mr-2" />
               Refresh
             </Button>
           </div>
          
          {/* Room Info */}
          <div className="text-center">
            <h2 className="text-xl font-bold mb-2">Room #{room.id}</h2>
            <Badge variant={gameState === 'waiting' ? 'default' : gameState === 'playing' ? 'secondary' : 'outline'}>
              {gameState === 'waiting' ? 'Waiting for Players' : 
               gameState === 'playing' ? 'Game in Progress' : 
               gameState === 'completed' ? 'Game Completed' : 'Cancelled'}
            </Badge>
          </div>
        </div>

        {/* Game Controls */}
        <div className="p-6 space-y-4">
          <h3 className="text-lg font-semibold">Game Controls</h3>
          
          {isCreator && gameState === 'waiting' && (
            <Button onClick={handleStartGame} className="w-full">
              <Play className="h-4 w-4 mr-2" />
              Start Game
            </Button>
          )}
          
          {isCreator && gameState === 'playing' && (
            <Button onClick={handleEndGame} variant="destructive" className="w-full">
              <Square className="h-4 w-4 mr-2" />
              End Game
            </Button>
          )}
          
                     <Button onClick={handleLeaveRoom} variant="outline" className="w-full">
             Leave Room
           </Button>
           
           <Button onClick={handleLeaveTournament} variant="destructive" className="w-full">
             Leave Tournament
           </Button>
           
           {/* Demo Controls */}
           <div className="pt-4 border-t border-border">
             <h4 className="text-sm font-medium mb-2 text-muted-foreground">Demo Controls</h4>
             <div className="space-y-2">
               <Button 
                 size="sm" 
                 variant="outline" 
                 className="w-full text-xs"
                 onClick={() => setPot(prev => prev + 10)}
               >
                 Add $10 to Pot
               </Button>
               <Button 
                 size="sm" 
                 variant="outline" 
                 className="w-full text-xs"
                 onClick={() => setCurrentBet(prev => prev + 5)}
               >
                 Increase Bet by $5
               </Button>
               <Button 
                 size="sm" 
                 variant="outline" 
                 className="w-full text-xs"
                 onClick={() => setCurrentPlayer(`Player ${Math.floor(Math.random() * room.roomMembers.length) + 1}`)}
               >
                 Random Active Player
               </Button>
             </div>
           </div>
        </div>

                 {/* Player List */}
         <div className="p-6 space-y-4">
           <h3 className="text-lg font-semibold">Players ({room.roomMembers.length}/{room.maxMembers})</h3>
           <div className="space-y-2">
             {room.roomMembers.map((memberId, index) => (
               <div key={memberId} className={`flex items-center gap-2 p-2 rounded-lg ${
                 memberId === Number(user?.id) ? 'bg-primary/20 border border-primary' : 'bg-muted/50'
               }`}>
                 {memberId === room.createdBy && <Crown className="h-4 w-4 text-yellow-500" />}
                 <Users className="h-4 w-4 text-primary" />
                 <span className="text-sm">
                   {memberId === Number(user?.id) ? 'You' : `Player ${index + 1}`}
                   {memberId === room.createdBy && ' (Host)'}
                 </span>
                 {memberId === Number(user?.id) && (
                   <Badge variant="secondary" className="ml-auto text-xs">Current</Badge>
                 )}
               </div>
             ))}
           </div>
         </div>

                 {/* Game Stats */}
         <div className="p-6 space-y-4">
           <h3 className="text-lg font-semibold">Game Stats</h3>
           <div className="space-y-2">
             <div className="flex justify-between">
               <span className="text-sm text-muted-foreground">Current Pot:</span>
               <span className="font-medium">${pot}</span>
             </div>
             <div className="flex justify-between">
               <span className="text-sm text-muted-foreground">Current Bet:</span>
               <span className="font-medium">${currentBet}</span>
             </div>
             <div className="flex justify-between">
               <span className="text-sm text-muted-foreground">Active Player:</span>
               <span className="font-medium">{currentPlayer}</span>
             </div>
           </div>
         </div>

         {/* User State */}
         {userState && (
           <div className="p-6 space-y-4 border-t border-border">
             <h3 className="text-lg font-semibold">Your Status</h3>
             <div className="space-y-2">
               <div className="flex justify-between">
                 <span className="text-sm text-muted-foreground">Room State:</span>
                 <Badge variant={userState.roomState === 'waiting' ? 'default' : 
                               userState.roomState === 'playing' ? 'secondary' : 
                               userState.roomState === 'completed' ? 'outline' : 'destructive'}>
                   {userState.roomState || 'None'}
                 </Badge>
               </div>
               <div className="flex justify-between">
                 <span className="text-sm text-muted-foreground">Tournament State:</span>
                 <Badge variant={userState.tournamentState === 'registered' ? 'default' : 
                               userState.tournamentState === 'playing' ? 'secondary' : 
                               userState.tournamentState === 'completed' ? 'outline' : 'destructive'}>
                   {userState.tournamentState || 'None'}
                 </Badge>
               </div>
               <div className="flex justify-between">
                 <span className="text-sm text-muted-foreground">Current Room:</span>
                 <span className="font-medium">{userState.currentRoomId || 'None'}</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-sm text-muted-foreground">Current Tournament:</span>
                 <span className="font-medium">{userState.currentTournamentId || 'None'}</span>
               </div>
             </div>
           </div>
         )}
      </div>

      {/* Main Game Area */}
      <div className="flex-1 flex flex-col">
        {/* Game Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary">{tournament.name}</h1>
              <p className="text-muted-foreground">Room #{room.id} - {gameState}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Entry Fee</p>
              <p className="text-lg font-semibold">{tournament.entryFee}</p>
            </div>
          </div>
        </div>

                 {/* Game Table */}
         <div className="flex-1 p-6">
           <div className="h-full bg-green-800 rounded-full border-8 border-yellow-600 flex items-center justify-center relative">
             {/* Player Positions Around the Table */}
             <div className="absolute inset-0 flex items-center justify-center">
               {/* Center Info */}
               <div className="text-center text-white z-10">
                 <h2 className="text-2xl font-bold mb-2">Poker Table</h2>
                 <p className="text-lg mb-1">Game State: {gameState}</p>
                 <p className="text-sm">Players: {room.roomMembers.length}/{room.maxMembers}</p>
                 
                 {gameState === 'waiting' && (
                   <div className="mt-4">
                     <p className="text-yellow-300 text-sm">Waiting for players...</p>
                     <div className="flex justify-center mt-2">
                       <div className="animate-pulse bg-white/20 rounded-full p-2">
                         <Gamepad2 className="h-6 w-6" />
                       </div>
                     </div>
                   </div>
                 )}
                 
                 {gameState === 'playing' && (
                   <div className="mt-4">
                     <p className="text-green-300 text-sm">Game in Progress!</p>
                     <div className="text-xs text-white/80 mt-1">
                       Pot: ${pot} | Bet: ${currentBet}
                     </div>
                   </div>
                 )}
                 
                 {gameState === 'completed' && (
                   <div className="mt-4">
                     <p className="text-yellow-300 text-sm">Game Completed!</p>
                     <div className="text-xs text-white/80 mt-1">
                       Winner: Player 2 | Prize: ${pot}
                     </div>
                   </div>
                 )}
               </div>
             </div>

             {/* Player Position 1 - Top */}
             {room.roomMembers[0] && (
               <div className="absolute top-2 left-1/2 transform -translate-x-1/2">
                 <div className="bg-blue-600 rounded-lg p-2 text-white text-xs text-center min-w-[80px]">
                   <div className="font-bold">Player 1</div>
                   <div className="text-xs opacity-80">$100</div>
                   {room.roomMembers[0] === Number(user?.id) && <div className="text-yellow-300">You</div>}
                 </div>
               </div>
             )}

             {/* Player Position 2 - Top Right */}
             {room.roomMembers[1] && (
               <div className="absolute top-8 right-8">
                 <div className="bg-red-600 rounded-lg p-2 text-white text-xs text-center min-w-[80px]">
                   <div className="font-bold">Player 2</div>
                   <div className="text-xs opacity-80">$150</div>
                   {room.roomMembers[1] === Number(user?.id) && <div className="text-yellow-300">You</div>}
                 </div>
               </div>
             )}

             {/* Player Position 3 - Right */}
             {room.roomMembers[2] && (
               <div className="absolute top-1/2 right-2 transform -translate-y-1/2">
                 <div className="bg-green-600 rounded-lg p-2 text-white text-xs text-center min-w-[80px]">
                   <div className="font-bold">Player 3</div>
                   <div className="text-xs opacity-80">$200</div>
                   {room.roomMembers[2] === Number(user?.id) && <div className="text-yellow-300">You</div>}
                 </div>
               </div>
             )}

             {/* Player Position 4 - Bottom Right */}
             {room.roomMembers[3] && (
               <div className="absolute bottom-8 right-8">
                 <div className="bg-purple-600 rounded-lg p-2 text-white text-xs text-center min-w-[80px]">
                   <div className="font-bold">Player 4</div>
                   <div className="text-xs opacity-80">$120</div>
                   {room.roomMembers[3] === Number(user?.id) && <div className="text-yellow-300">You</div>}
                 </div>
               </div>
             )}

             {/* Player Position 5 - Bottom */}
             {room.roomMembers[4] && (
               <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
                 <div className="bg-orange-600 rounded-lg p-2 text-white text-xs text-center min-w-[80px]">
                   <div className="font-bold">Player 5</div>
                   <div className="text-xs opacity-80">$180</div>
                   {room.roomMembers[4] === Number(user?.id) && <div className="text-yellow-300">You</div>}
                 </div>
               </div>
             )}

             {/* Player Position 6 - Bottom Left */}
             {room.roomMembers[5] && (
               <div className="absolute bottom-8 left-8">
                 <div className="bg-pink-600 rounded-lg p-2 text-white text-xs text-center min-w-[80px]">
                   <div className="font-bold">Player 6</div>
                   <div className="text-xs opacity-80">$90</div>
                   {room.roomMembers[5] === Number(user?.id) && <div className="text-yellow-300">You</div>}
                 </div>
               </div>
             )}

             {/* Player Position 7 - Left */}
             {room.roomMembers[6] && (
               <div className="absolute top-1/2 left-2 transform -translate-y-1/2">
                 <div className="bg-indigo-600 rounded-lg p-2 text-white text-xs text-center min-w-[80px]">
                   <div className="font-bold">Player 7</div>
                   <div className="text-xs opacity-80">$160</div>
                   {room.roomMembers[6] === Number(user?.id) && <div className="text-yellow-300">You</div>}
                 </div>
               </div>
             )}

             {/* Player Position 8 - Top Left */}
             {room.roomMembers[7] && (
               <div className="absolute top-8 left-8">
                 <div className="bg-teal-600 rounded-lg p-2 text-white text-xs text-center min-w-[80px]">
                   <div className="font-bold">Player 8</div>
                   <div className="text-xs opacity-80">$140</div>
                   {room.roomMembers[7] === Number(user?.id) && <div className="text-yellow-300">You</div>}
                 </div>
               </div>
             )}

             {/* Empty Seats */}
             {Array.from({ length: Math.max(0, room.maxMembers - room.roomMembers.length) }, (_, index) => (
               <div key={`empty-${index}`} className="absolute">
                 {(() => {
                   const position = room.roomMembers.length + index;
                   let className = '';
                   
                   switch (position) {
                     case 0: // Top
                       className = 'top-2 left-1/2 transform -translate-x-1/2';
                       break;
                     case 1: // Top Right
                       className = 'top-8 right-8';
                       break;
                     case 2: // Right
                       className = 'top-1/2 right-2 transform -translate-y-1/2';
                       break;
                     case 3: // Bottom Right
                       className = 'bottom-8 right-8';
                       break;
                     case 4: // Bottom
                       className = 'bottom-2 left-1/2 transform -translate-x-1/2';
                       break;
                     case 5: // Bottom Left
                       className = 'bottom-8 left-8';
                       break;
                     case 6: // Left
                       className = 'top-1/2 left-2 transform -translate-y-1/2';
                       break;
                     case 7: // Top Left
                       className = 'top-8 left-8';
                       break;
                   }
                   
                   return (
                     <div className={className}>
                       <div className="bg-gray-600/50 rounded-lg p-2 text-white/50 text-xs text-center min-w-[80px] border-2 border-dashed border-white/30">
                         <div className="font-bold">Empty Seat</div>
                         <div className="text-xs opacity-60">Join to play</div>
                       </div>
                     </div>
                   );
                 })()}
               </div>
             ))}
           </div>
         </div>
      </div>
    </div>
  );
};

export default GamePage;
