import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trophy, Medal, Award, Users } from 'lucide-react';
import { Tournament } from '@/lib/types';
import { formatCurrency } from '@/lib/currencyUtils';

interface TournamentResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  tournament: Tournament;
}

interface TournamentResult {
  position: number;
  playerName: string;
  prize: string;
  points?: number;
}

const TournamentResultsModal: React.FC<TournamentResultsModalProps> = ({
  isOpen,
  onClose,
  tournament,
}) => {
  // Mock tournament results - in real implementation, this would come from API
  const mockResults: TournamentResult[] = [
    { position: 1, playerName: 'Player1', prize: '500.00', points: 100 },
    { position: 2, playerName: 'Player2', prize: '300.00', points: 75 },
    { position: 3, playerName: 'Player3', prize: '200.00', points: 50 },
    { position: 4, playerName: 'Player4', prize: '0.00', points: 25 },
    { position: 5, playerName: 'Player5', prize: '0.00', points: 10 },
  ];

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return <span className="text-sm font-medium text-muted-foreground">#{position}</span>;
    }
  };

  const getPositionBadgeVariant = (position: number) => {
    switch (position) {
      case 1:
        return 'default' as const;
      case 2:
        return 'secondary' as const;
      case 3:
        return 'outline' as const;
      default:
        return 'outline' as const;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-500" />
            Tournament Results: {tournament.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Tournament Summary */}
          <div className="bg-muted/50 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Total Prize Pool</span>
              <span className="text-lg font-bold text-green-600">
                {formatCurrency(tournament.prizePool, tournament.currency)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Total Players</span>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span className="font-medium">{tournament.Registrations?.length || 0}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Status</span>
              <Badge variant="secondary">{tournament.dynamicStatus}</Badge>
            </div>
          </div>

          {/* Results Table */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Final Standings</h3>
            <div className="space-y-2">
              {mockResults.map((result) => (
                <div
                  key={result.position}
                  className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {getPositionIcon(result.position)}
                    <div>
                      <p className="font-medium">{result.playerName}</p>
                      {result.points && (
                        <p className="text-sm text-muted-foreground">{result.points} points</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={getPositionBadgeVariant(result.position)}>
                      Position #{result.position}
                    </Badge>
                    <p className="text-sm font-medium text-green-600 mt-1">
                      {formatCurrency(result.prize, tournament.currency)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TournamentResultsModal;
