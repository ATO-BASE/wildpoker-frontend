import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, RefreshCw, Users, BarChart3 } from 'lucide-react';
import { roomAPI } from '@/utils/api';
import { RoomCard } from './RoomCard';
import { toast } from 'sonner';

interface Room {
  id: number;
  roomId: string;
  tournamentId: number;
  roomMembers: number[];
  roomState: 'waiting' | 'playing' | 'completed' | 'cancelled';
  maxMembers: number;
  minMembers: number;
  createdDate: string;
  Tournament?: {
    id: number;
    name: string;
    status: string;
  };
  creator?: {
    id: number;
    username: string;
    firstName: string;
  };
}

interface RoomStats {
  totalRooms: number;
  activeRooms: number;
  totalPlayers: number;
  averagePlayersPerRoom: number;
  rooms: Array<{
    id: number;
    roomId: string;
    playerCount: number;
    maxPlayers: number;
    state: string;
  }>;
}

interface RoomListProps {
  tournamentId: number;
  currentUserId?: number;
  onJoinRoom?: (roomId: number) => void;
  onViewDetails?: (roomId: number) => void;
}

export const RoomList: React.FC<RoomListProps> = ({
  tournamentId,
  currentUserId,
  onJoinRoom,
  onViewDetails
}) => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [stats, setStats] = useState<RoomStats | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchRooms = async () => {
    try {
      setIsLoading(true);
      const response = await roomAPI.getTournamentRooms(tournamentId);
      setRooms(response.rooms || []);
    } catch (error) {
      console.error('Error fetching rooms:', error);
      toast.error('Failed to load rooms');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await roomAPI.getTournamentRoomStats(tournamentId);
      setStats(response.stats);
    } catch (error) {
      console.error('Error fetching room stats:', error);
    }
  };

  const searchRooms = async () => {
    if (!searchTerm.trim()) {
      fetchRooms();
      return;
    }

    try {
      setIsLoading(true);
      const response = await roomAPI.searchRooms(searchTerm, tournamentId);
      setRooms(response.rooms || []);
    } catch (error) {
      console.error('Error searching rooms:', error);
      toast.error('Failed to search rooms');
    } finally {
      setIsLoading(false);
    }
  };

  const refreshRooms = async () => {
    setIsRefreshing(true);
    await Promise.all([fetchRooms(), fetchStats()]);
    setIsRefreshing(false);
    toast.success('Rooms refreshed');
  };

  const triggerRoomCreation = async () => {
    try {
      await roomAPI.triggerRoomCreation(tournamentId);
      toast.success('Room creation triggered');
      await fetchRooms();
    } catch (error) {
      console.error('Error triggering room creation:', error);
      toast.error('Failed to trigger room creation');
    }
  };

  useEffect(() => {
    fetchRooms();
    fetchStats();
  }, [tournamentId]);

  const filteredRooms = rooms.filter(room => {
    if (!searchTerm) return true;
    return room.roomId.toLowerCase().includes(searchTerm.toLowerCase()) ||
           room.Tournament?.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Tournament Rooms</h2>
          {stats && (
            <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <BarChart3 className="h-4 w-4" />
                {stats.totalRooms} rooms
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {stats.totalPlayers} players
              </span>
              <span>
                {stats.averagePlayersPerRoom.toFixed(1)} avg/room
              </span>
            </div>
          )}
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={triggerRoomCreation}
            disabled={isLoading}
          >
            Create Rooms
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={refreshRooms}
            disabled={isRefreshing}
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search rooms by ID or tournament name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                onKeyPress={(e) => e.key === 'Enter' && searchRooms()}
              />
            </div>
            <Button onClick={searchRooms} disabled={isLoading}>
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Room Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Rooms</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalRooms}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Active Rooms</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeRooms}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Players</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalPlayers}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Avg Players/Room</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.averagePlayersPerRoom.toFixed(1)}</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Rooms Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          <RefreshCw className="h-6 w-6 animate-spin" />
          <span className="ml-2">Loading rooms...</span>
        </div>
      ) : filteredRooms.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              {searchTerm ? 'No rooms found matching your search.' : 'No rooms available yet.'}
            </p>
            {!searchTerm && (
              <Button 
                className="mt-4" 
                onClick={triggerRoomCreation}
              >
                Create First Room
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              currentUserId={currentUserId}
              onJoinRoom={onJoinRoom}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default RoomList;


