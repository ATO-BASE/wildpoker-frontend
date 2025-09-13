import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import TournamentList from "@/components/tournament/TournamentList";
// import CashGameList from "@/components/CashGameList";
import { useState, useEffect, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useTournaments } from "@/hooks/useTournaments";
import { useTournamentWebSocket } from "@/hooks/useTournamentWebSocket";
import { tournamentAPI } from "@/utils/api";
// import { useCashGames } from "@/hooks/useCashGames";


import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const TournamentsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [gameFilter, setGameFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Initialize WebSocket for real-time updates
  useTournamentWebSocket();

  const { tournaments, isLoading, isError } = useTournaments(searchTerm, gameFilter, statusFilter);
  

  
  const processedTournaments = tournaments.map(t => {
    return {
      ...t,
      parsedStartTime: new Date(t.startsAt),
      lateRegEndDate: new Date(new Date(t.startsAt).getTime() + (t.lateRegMin * 60000)),
    };
  });

  const handleJoinGame = (gameName: string, stakes: string) => {
    toast.success(`Successfully joined ${gameName} (${stakes}) table!`);
  };

  return (
    <>
      <div className="animate-fade-in-up">
        <h1 className="text-4xl font-bold text-primary mb-2">Tournament Lobby</h1>
        <p className="text-muted-foreground mb-8">Find your next challenge and claim your victory.</p>
      </div>

      <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4 mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search by game name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 w-full"
          />
        </div>
       
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
        
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="registering">Registering</SelectItem>
            <SelectItem value="late Reg">Late Reg</SelectItem>
            <SelectItem value="running">Running</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
            <SelectItem value="completed">Finished</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="tournaments" className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <TabsContent value="tournaments">
          <Card>
            <CardHeader>
              <CardTitle>All Tournaments {tournaments.length}</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading && (
                <div className="text-center py-8">
                  <div className="text-lg">Loading tournaments...</div>
                </div>
              )}
              {isError && (
                <div className="text-center py-8">
                  <div className="text-lg text-red-500">Error loading tournaments. Please try again.</div>
                </div>
              )}
              {!isLoading && !isError && tournaments.length === 0 && (
                <div className="text-center py-8">
                  <div className="text-lg">No tournaments found.</div>
                </div>
              )}
              {!isLoading && !isError && tournaments.length > 0 && (
                <TournamentList
                  tournaments={processedTournaments}
                />
              )}
            </CardContent>
          </Card>
        </TabsContent>
       
      </Tabs>
    </>
  );
};

export default TournamentsPage;
