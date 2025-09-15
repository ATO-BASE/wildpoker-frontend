import { TableRow, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Countdown from "./Countdown";
import { Tournament } from "@/lib/types";
import { Link, useNavigate } from "react-router-dom";
import { getTournamentStatusVariant, TOURNAMENT_STATUS } from "@/lib/tournamentUtils";
import { formatCurrency, parseCurrency } from "@/lib/currencyUtils";
import { useEffect, useState } from "react";
import { Eye, Gamepad2, Loader2, Trophy, Users } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { useTournamentsData } from "@/contexts/TournamentsContext";
import TournamentDetailModal from "./TournamentDetailModal";
import TournamentRegistrationModal from "./TournamentRegistrationModal";
import TournamentResultsModal from "./TournamentResultsModal";
import { API_BASE_URL } from "@/utils/api";

interface TournamentRowProps {
    tournament: Tournament;
    onBannerClick: (url: string) => void;
}

const TournamentRow = ({ tournament, onBannerClick }: TournamentRowProps) => {

    console.log("<<<---TOURNAMENTS--->>>", tournament.status , ":::", tournament.name);

    const [showRegistrationModal, setShowRegistrationModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showResultsModal, setShowResultsModal] = useState(false);
    const [bg, setBg] = useState('');
    const imageUrl = API_BASE_URL + '/' + tournament.banner;
    const navigate = useNavigate();

    const { user } = useAuth();
    const { registerPlayer, unregisterPlayer, isRegistering, isUnregistering } = useTournamentsData();

    // Update background color based on tournament status
    useEffect(() => {
        switch (tournament.dynamicStatus) {
            case TOURNAMENT_STATUS.REGISTERING:
                setBg('bg-primary text-black');
                break;
            case TOURNAMENT_STATUS.RUNNING:
                setBg('bg-destructive');
                break;
            case TOURNAMENT_STATUS.FINISHED:
                setBg('bg-gray-500 text-white');
                break;
            case TOURNAMENT_STATUS.LATE_REG:
                setBg('bg-warning text-black');
                break;
            default:
                setBg('');
        }
    }, [tournament.dynamicStatus]);

    const displayBuyIn = tournament.entryFee.toLowerCase() === 'free' ? 'Free' : formatCurrency(parseCurrency(tournament.entryFee));
    const displayPrizePool = formatCurrency(parseCurrency(tournament.pool));

    const handleRegister = async () => {
        if (!user) {
            toast.error('You must be logged in to register.');
            return;
        }
        setShowRegistrationModal(true);
    };

    const handleConfirmRegistration = async (userResultBalance: number) => {
        if (!user) return;
        
        try {
            await registerPlayer(tournament.id, userResultBalance);
            setShowRegistrationModal(false);
        } catch (error) {
            // Error is already handled in the context
            console.error('Registration error:', error);
        }
    };

    const handleUnregister = async () => {
        if (!user) {
            toast.error('You must be logged in to unregister.');
            return;
        }

        try {
            await unregisterPlayer(tournament.id);
        } catch (error) {
            // Error is already handled in the context
            console.error('Unregistration error:', error);
        }
    };

    const handleEnterLobby = async () => {
        if (!user) {
            toast.error('You must be logged in to enter lobby.');
            return;
        }

        try {
            // Call the API to update registration status to 'in_lobby'
            const token = localStorage.getItem('authToken');
            const response = await fetch(`${API_BASE_URL}/api/users/tournaments/${tournament.id}/enter-lobby`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                toast.success('Successfully entered lobby!');
                // Navigate to game stage after successful API call
                navigate(`/gamestage/${tournament.id}`, {
                    state: {
                        tournament: tournament,
                        isFromTournament: true
                    }
                });
            } else {
                const errorData = await response.json();
                console.error('❌ Enter lobby error:', errorData);
                toast.error(errorData.error || 'Failed to enter lobby');
            }
        } catch (error) {
            console.error('Error entering lobby:', error);
            toast.error('Failed to enter lobby');
        }
    };

    const handleAction = async () => {
        if (!isAuth()) {
            toast.error('You must be logged in to perform this action.');
            return;
        }

        // Handle different actions based on tournament state
        if (!isStarted()) {
            // Tournament hasn't started yet - handle registration
            if (!isRegistered()) {
                await handleRegister();
            }
        } else if (isStarted() && !isFinished()) {
            // Tournament is running
            if (isRegistered()) {
                // Enter lobby if registered
                await handleEnterLobby();
            } else if (isLatetime()) {
                // Bonus register during late registration period
                await handleRegister();
            }
        } else if (isStarted() && isFinished()) {
            // Tournament is finished - show results
            if (isRegistered()) {
                setShowResultsModal(true);
            }
        }
    };

    // Helper functions for button logic
    const isAuth = () => {
        return !!user; // Check if user token exists
    };

    const isRegistered = () => {
        return tournament.isRegistered; // Check if user is registered for this tournament
    };

    const isStarted = () => {
        if (!tournament.parsedStartTime) return false;
        const now = new Date();
        return now >= tournament.parsedStartTime; // Check if tournament start time has passed
    };

    const isFinished = () => {
        if (!tournament.parsedStartTime || !tournament.durationHours) return false;
        const now = new Date();
        const endTime = new Date(tournament.parsedStartTime.getTime() + (tournament.durationHours * 60 * 60 * 1000));
        return now >= endTime; // Check if tournament duration has ended
    };

    const isLatetime = () => {
        if (!tournament.parsedStartTime || !tournament.lateRegMin) return false;
        const now = new Date();
        const lateRegEndTime = new Date(tournament.parsedStartTime.getTime() + (tournament.lateRegMin * 60 * 1000));
        return now <= lateRegEndTime; // Check if we're still within late registration period
    };

    // Simplified button display logic
    const getActionButton = () => {
        if (!isAuth()) {
            return (
                <Button variant="outline" size="sm" disabled>
                    Require Login
                </Button>
            );
        } else {
            if (!isStarted()) {
                if (isRegistered()) {
                    return (
                        <Button variant="outline" size="sm" disabled>
                            Registered
                        </Button>
                    );
                } else {
                    return (
                        <Button
                            size="sm"
                            onClick={handleAction}
                            disabled={isRegistering || isUnregistering}
                        >
                            {isRegistering ? (
                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            ) : null}
                            Registering Now
                        </Button>
                    );
                }
            } else if (isStarted() && !isFinished()) {
                if (isRegistered()) {
                    return (
                        <Button size="sm" onClick={handleAction}>
                            <Gamepad2 className="h-4 w-4 mr-2" />
                            Enter Lobby
                        </Button>
                    );
                } else {
                    if (isLatetime()) {
                        return (
                            <Button
                                size="sm"
                                onClick={handleAction}
                                variant="secondary"
                                disabled={isRegistering || isUnregistering}
                            >
                                {isRegistering ? (                                                                                                                                                                                                                                                                                                                                               
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                ) : null}
                                Bonus Register
                            </Button>
                        );
                    } else {
                        return (
                            <div className="flex gap-1">
                                <Button 
                                    variant="outline" 
                                    size="sm" 
                                    onClick={() => navigate(`/tournaments/${tournament.id}/rooms`)}
                                >
                                    <Users className="h-4 w-4 mr-2" />
                                    View Rooms
                                </Button>
                            </div>
                        );
                    }
                }
            } else if (isStarted() && isFinished()) {
                if (isRegistered()) {
                    return (
                        <Button size="sm" onClick={handleAction} variant="secondary">
                            <Trophy className="h-4 w-4 mr-2" />
                            Result
                        </Button>
                    );
                } else {
                    return (
                        <Button variant="outline" size="sm" disabled>
                            Finished
                        </Button>
                    );
                }
            }
        }
    };

    return (
        <>
            <TableRow>
                <TableCell className="font-medium">
                    {/* Thumbnail + Name */}
                    <div className="flex items-center gap-2">
                        <img
                            src={imageUrl}
                            alt="Tournament Banner"
                            className="w-12 h-8 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                            onClick={() => onBannerClick(imageUrl)}
                        />
                        <span 
                            className="hover:underline cursor-pointer text-sm font-medium" 
                            onClick={() => setShowDetailModal(true)}
                        >
                            {tournament.name}
                        </span>
                    </div>
                </TableCell>
                <TableCell className="text-sm">{displayBuyIn}</TableCell>
                <TableCell className="text-sm">{displayPrizePool}</TableCell>
                <TableCell className="text-sm">
                    <Countdown
                        targetDate={tournament.parsedStartTime}
                        status={tournament.dynamicStatus}
                        lateRegEndDate={tournament.lateRegEndDate}
                    />
                </TableCell>
                <TableCell>
                    <Badge 
                        variant={getTournamentStatusVariant(tournament.dynamicStatus)}
                        className={bg}
                    >
                        {tournament.status}
                    </Badge>
                </TableCell>
                <TableCell className="text-sm">
                    {`${tournament.Registrations?.length || 0} / ${tournament.maxPlayers || 0}`}
                </TableCell>
                <TableCell className="text-right">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowDetailModal(true)}
                    >
                        <Eye className="h-4 w-4 mr-2" />
                        Details
                    </Button>
                </TableCell>
                <TableCell>
                    {getActionButton()}
                </TableCell>
            </TableRow>
            
            <TournamentDetailModal
                isOpen={showDetailModal}
                onClose={() => setShowDetailModal(false)}
                tournament={tournament}
                handleAction={handleAction}
            />
            
            <TournamentRegistrationModal
                isOpen={showRegistrationModal}
                onClose={() => setShowRegistrationModal(false)}
                onConfirm={handleConfirmRegistration}
                tournament={tournament}
                isLoading={isRegistering}
            />
            
            <TournamentResultsModal
                isOpen={showResultsModal}
                onClose={() => setShowResultsModal(false)}
                tournament={tournament}
            />
        </>
    );
};

export default TournamentRow;