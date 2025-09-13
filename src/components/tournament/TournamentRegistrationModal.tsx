import React, { useEffect, useState, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Tournament } from '@/lib/types';
import { formatCurrency, parseCurrency } from '@/lib/currencyUtils';
import { useAuth } from '@/contexts/AuthContext';
import { userAPI } from '@/utils/api';

interface TournamentRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (userResultBalance: number) => void;
  tournament: Tournament;
  isLoading?: boolean;
}

const TournamentRegistrationModal: React.FC<TournamentRegistrationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  tournament,
  isLoading = false
}) => {
  const { user } = useAuth();
  const [currentBalance, setCurrentBalance] = useState<number>(0);
  const [isLoadingBalance, setIsLoadingBalance] = useState(false);

  const displayBuyIn = tournament.entryFee?.toLowerCase() === 'free' 
    ? 'Free' 
    : formatCurrency(parseCurrency(tournament.entryFee || '0'));
  
  const entryFee = parseFloat((tournament.entryFee as string) || '0');
  const startingStack = parseFloat((tournament.startingStack as unknown as string) || '0');
  
  // User needs enough balance for both entry fee AND starting stack
  const requiredBalance = Math.max(entryFee, startingStack);
  const hasEnoughBalance = currentBalance >= requiredBalance;

  const fetchCurrentBalance = useCallback(async () => {
    setIsLoadingBalance(true);
    try {
      // Try to get profile first, fallback to dashboard if profile fails
      let profileData;
      try {
        profileData = await userAPI.getProfile();
        console.log("New user data for the create tournament modal --->>>", profileData);
      } catch (profileError) {
        console.log('Profile endpoint failed, trying dashboard:', profileError);
        profileData = await userAPI.getDashboard();
        console.log("Dashboard data for the create tournament modal --->>>", profileData);
      }
      
      const balance = parseFloat(profileData.balance || '0');
      setCurrentBalance(balance);
    } catch (error) {
      console.error('Failed to fetch current balance:', error);
      // Fallback to auth data if all APIs fail
      const fallbackBalance = typeof user?.balance === 'number' ? user.balance : parseFloat(user?.balance || '0');
      setCurrentBalance(fallbackBalance);
    } finally {
      setIsLoadingBalance(false);
    }
  }, [user?.balance]);

  // Fetch current balance from database when modal opens
  useEffect(() => {
    if (isOpen) {
      fetchCurrentBalance();
    }
  }, [isOpen, fetchCurrentBalance]);



  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Tournament Registration
          </DialogTitle>
          <DialogDescription className="text-base">
            If you want to attend this tournament you will pay <strong>{displayBuyIn}</strong> from your balance. Are you Okay?
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <div className="bg-muted/50 p-4 rounded-lg">
            <h4 className="font-medium text-sm mb-2">Tournament Details:</h4>
            <div className="space-y-1 text-sm text-muted-foreground">
              <div><strong>Name:</strong> {tournament.name}</div>
              <div><strong>Entry Fee:</strong> {displayBuyIn}</div>
              <div><strong>Max Players:</strong> {tournament.maxPlayers}</div>
              <div><strong>Status:</strong> {tournament.dynamicStatus}</div>
            </div>
          </div>
          
          <div className="mt-4 bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
            <h4 className="font-medium text-sm mb-2 text-blue-900 dark:text-blue-100">Your Balance:</h4>
            {isLoadingBalance ? (
              <div className="text-lg font-semibold text-blue-900 dark:text-blue-100">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                  Loading balance...
                </div>
              </div>
            ) : (
              <div className="text-lg font-semibold text-blue-900 dark:text-blue-100">
                {currentBalance.toFixed(2)} {tournament.currency || 'USDT'}
                <div className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                  (Live from database)
                </div>
              </div>
            )}
            {!isLoadingBalance && hasEnoughBalance && (
              <div className="mt-2 text-sm text-green-600 dark:text-green-400">
                ✅ Sufficient balance. After registration: {(currentBalance - entryFee).toFixed(2)} {tournament.currency || 'USDT'}
              </div>
            )}
            {!isLoadingBalance && !hasEnoughBalance && (
              <div className="mt-2 text-sm text-red-600 dark:text-red-400">
                ⚠️ Insufficient balance. You need {requiredBalance.toFixed(2)} {tournament.currency || 'USDT'} to register.
                {startingStack > entryFee && (
                  <div className="mt-1 text-xs">
                    (Entry fee: {entryFee.toFixed(2)}, Starting stack: {startingStack.toFixed(2)})
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button 
            variant="outline" 
            onClick={onClose} 
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button 
            onClick={() => {
              const newBalance = currentBalance - entryFee;
              onConfirm(newBalance);
            }} 
            disabled={isLoading || !hasEnoughBalance || isLoadingBalance}
            className="min-w-[100px]"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Processing...
              </div>
            ) : (
              'Okay'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TournamentRegistrationModal;
