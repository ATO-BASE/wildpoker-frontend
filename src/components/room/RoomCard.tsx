import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, Clock, Lock, Play, Search } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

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

interface RoomCardProps {
  room: Room;
  onJoinRoom?: (roomId: number) => void;
  onViewDetails?: (roomId: number) => void;
  currentUserId?: number;
}

export const RoomCard: React.FC<RoomCardProps> = ({
  room,
  onJoinRoom,
  onViewDetails,
  currentUserId
}) => {
  const isUserInRoom = currentUserId ? room.roomMembers.includes(currentUserId) : false;
  const isRoomFull = room.roomMembers.length >= room.maxMembers;
  const canJoin = room.roomState === 'waiting' && !isRoomFull && !isUserInRoom;

  const getRoomStateVariant = (state: string) => {
    switch (state) {
      case 'waiting':
        return 'default';
      case 'playing':
        return 'secondary';
      case 'completed':
        return 'outline';
      case 'cancelled':
        return 'destructive';
      default:
        return 'default';
    }
  };

  const getRoomStateIcon = (state: string) => {
    switch (state) {
      case 'waiting':
        return <Clock className="h-4 w-4" />;
      case 'playing':
        return <Play className="h-4 w-4" />;
      case 'completed':
        return <Search className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">
            Room {room.roomId}
          </CardTitle>
          <Badge 
            variant={getRoomStateVariant(room.roomState)}
            className="flex items-center gap-1"
          >
            {getRoomStateIcon(room.roomState)}
            {room.roomState.charAt(0).toUpperCase() + room.roomState.slice(1)}
          </Badge>
        </div>
        {room.Tournament && (
          <p className="text-sm text-muted-foreground">
            Tournament: {room.Tournament.name}
          </p>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Room Stats */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span>
              {room.roomMembers.length} / {room.maxMembers} players
            </span>
          </div>
          <div className="text-muted-foreground">
            Min: {room.minMembers}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{
              width: `${(room.roomMembers.length / room.maxMembers) * 100}%`
            }}
          />
        </div>

        {/* Room Info */}
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center justify-between">
            <span>Created:</span>
            <span>{formatDistanceToNow(new Date(room.createdDate), { addSuffix: true })}</span>
          </div>
          {room.creator && (
            <div className="flex items-center justify-between">
              <span>Creator:</span>
              <span>{room.creator.firstName || room.creator.username}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          {isUserInRoom ? (
            <Button variant="outline" className="flex-1" disabled>
              <Lock className="h-4 w-4 mr-2" />
              You're in this room
            </Button>
          ) : canJoin ? (
            <Button 
              className="flex-1" 
              onClick={() => onJoinRoom?.(room.id)}
            >
              <Users className="h-4 w-4 mr-2" />
              Join Room
            </Button>
          ) : (
            <Button variant="outline" className="flex-1" disabled>
              {isRoomFull ? 'Room Full' : 'Cannot Join'}
            </Button>
          )}
          
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => onViewDetails?.(room.id)}
          >
            <Search className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default RoomCard;


