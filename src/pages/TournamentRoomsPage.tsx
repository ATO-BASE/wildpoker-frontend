import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Users, Calendar, Trophy } from 'lucide-react';
import { RoomList } from '@/components/room/RoomList';
import { useRoomWebSocket } from '@/hooks/useRoomWebSocket';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { tournamentAPI } from '@/utils/api';
import { toast } from 'sonner';

const TournamentRoomsPage: React.FC = () => {
  const { tournamentId } = useParams<{ tournamentId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isJoiningRoom, setIsJoiningRoom] = useState<number | null>(null);

  const tournamentIdNum = tournamentId ? parseInt(tournamentId, 10) : 0;

  // Enable real-time room updates
  useRoomWebSocket(tournamentIdNum);

  // Fetch tournament details
  const { data: tournament, isLoading: tournamentLoading } = useQuery({
    queryKey: ['tournament', tournamentId],
    queryFn: () => tournamentAPI.getTournamentById(tournamentId!),
    enabled: !!tournamentId,
  });

  const handleJoinRoom = async (roomId: number) => {
    if (!user) {
      toast.error('You must be logged in to join a room');
      return;
    }

    setIsJoiningRoom(roomId);
    try {
      // For now, just show a message. In a real implementation,
      // you would handle room joining logic here
      toast.success(`Joining room ${roomId}...`);
      
      // Navigate to the game stage
      navigate(`/gamestage/${tournamentId}`, {
        state: {
          tournament: tournament,
          roomId: roomId,
          isFromTournament: true
        }
      });
    } catch (error) {
      console.error('Error joining room:', error);
      toast.error('Failed to join room');
    } finally {
      setIsJoiningRoom(null);
    }
  };

  const handleViewDetails = (roomId: number) => {
    // Navigate to room details page or show modal
    toast.info(`Viewing details for room ${roomId}`);
  };

  if (tournamentLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <span className="ml-2">Loading tournament...</span>
        </div>
      </div>
    );
  }

  if (!tournament) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Tournament Not Found</h2>
            <p className="text-muted-foreground mb-4">
              The tournament you're looking for doesn't exist or has been removed.
            </p>
            <Button onClick={() => navigate('/tournaments')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Tournaments
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Tournament Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/tournaments')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Tournaments
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-3xl font-bold">
                  {tournament.name}
                </CardTitle>
                <div className="flex items-center gap-4 mt-2 text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {new Date(tournament.startsAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{tournament.Registrations?.length || 0} players</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Trophy className="h-4 w-4" />
                    <span>{tournament.pool} USDT</span>
                  </div>
                </div>
              </div>
              <Badge 
                variant={
                  tournament.dynamicStatus === 'registering' ? 'default' :
                  tournament.dynamicStatus === 'running' ? 'secondary' :
                  tournament.dynamicStatus === 'finished' ? 'outline' : 'default'
                }
                className="text-lg px-4 py-2"
              >
                {tournament.dynamicStatus}
              </Badge>
            </div>
          </CardHeader>
        </Card>
      </div>

      {/* Room List */}
      <RoomList
        tournamentId={tournamentIdNum}
        currentUserId={user?.id}
        onJoinRoom={handleJoinRoom}
        onViewDetails={handleViewDetails}
      />
    </div>
  );
};

export default TournamentRoomsPage;


