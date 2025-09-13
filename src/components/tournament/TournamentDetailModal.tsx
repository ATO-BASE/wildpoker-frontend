import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Calendar, DollarSign, Trophy, Users, Gamepad2, Coins, Layers, UserMinus, Award, TimerOff, Clock8, Palette, Timer } from "lucide-react";
import { Tournament } from "@/lib/types";
import { formatCurrency, parseCurrency } from "@/lib/currencyUtils";
import { API_BASE_URL } from "@/utils/api";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { countries } from "@/lib/countries";


// Dummy handler


interface TournamentDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    tournament: Tournament;
    handleAction: (tournament: Tournament) => void;
}

const TournamentDetailModal = ({ isOpen, onClose, tournament, handleAction }: TournamentDetailModalProps) => {
    const [showDetailDialog, setShowDetailDialog] = useState(true); // toggle visibility
    const displayBuyIn = tournament.entryFee.toLowerCase() === 'free' ? 'Free' : formatCurrency(parseCurrency(tournament.entryFee));
    const displayPrizePool = formatCurrency(parseCurrency(tournament.pool));
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle>{tournament?.name}</DialogTitle>
                    <DialogDescription>
                        Tournament details and information
                    </DialogDescription>
                </DialogHeader>
                {tournament && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-medium">Start Time:</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {tournament.parsedStartTime.toLocaleString()}
                                </p>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <DollarSign className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-medium">Buy-in:</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {displayBuyIn}
                                </p>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Trophy className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-medium">Prize Pool:</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {displayPrizePool}
                                </p>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Users className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-medium">Players:</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {tournament.Registrations.length} / {tournament.maxPlayers}
                                </p>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Coins className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-medium">Currency:</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {tournament.currency}
                                </p>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Layers className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-medium">Starting Stack:</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {tournament.startingStack}
                                </p>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Timer className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-medium">Blind Speed:</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {tournament.blindspeed} sec
                                </p>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <UserMinus className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-medium">Min Players:</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {tournament.minPlayers}
                                </p>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Clock8 className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-medium">Late Reg:</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {tournament.lateRegMin} min
                                </p>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Palette className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-medium">Theme:</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {tournament.theme}
                                </p>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Clock8 className="h-4 w-4 text-primary" />
                                    <span className="text-sm font-medium">Prize Structure:</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {tournament.prizeStructure}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <span className="text-sm font-medium">Registered Players:</span>
                            <div className="max-h-32 overflow-y-auto border rounded p-2">
                                {tournament.Registrations.length > 0 ? (
                                    <div className="">
                                        {tournament.Registrations.map((player: any, index: number) => (
                                            <div key={index} className="text-sm flex items-center mb-2">
                                                <div className="w-1/12">
                                                    <Avatar className="h-10 w-10">
                                                        <AvatarImage src={API_BASE_URL + player.User.avatar} alt={player.User.username} />
                                                        <AvatarFallback>{player.User.username.substring(0, 2).toUpperCase()}</AvatarFallback>
                                                    </Avatar>
                                                </div>
                                                <div className="w-3/12">
                                                    {player.User.username || `Player ${index + 1}`}
                                                </div>
                                                <div className="w-5/12">
                                                    {player.User.email}
                                                </div>
                                                <div className="w-3/12">
                                                    <span className="flex items-center gap-2">
                                                        <img
                                                            src={`https://flagcdn.com/w20/${countries.find(c => c.name === player.User.country).code.toLowerCase()}.png`}
                                                            alt={player.User.country}
                                                            width={20}
                                                            height={15}
                                                            style={{ borderRadius: 2, objectFit: 'cover' }}
                                                            loading="lazy"
                                                        />
                                                        {player.User.country}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground">
                                        No players registered yet
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={onClose}>
                                Close
                            </Button>
                            {tournament.dynamicStatus === "registering" && (
                                <Button
                                    variant={tournament.isRegistered ? "destructive" : "default"}
                                    onClick={() => {
                                        handleAction(tournament);
                                        setShowDetailDialog(false);
                                    }}
                                >
                                    {tournament.isRegistered ? "Unregister" : "Register"}
                                    
                                </Button>
                            )}
                            {(tournament.dynamicStatus === "running" || tournament.dynamicStatus === "Late Reg") &&
                                tournament.isRegistered && (
                                    <Button
                                        onClick={() => {
                                            setShowDetailDialog(false);
                                            handleAction(tournament);
                                        }}
                                    >
                                        <Gamepad2 className="h-4 w-4 mr-2" />
                                        Enter Lobby
                                    </Button>
                                )}
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default TournamentDetailModal;
