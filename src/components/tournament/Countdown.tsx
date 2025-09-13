import React, { useState, useEffect } from 'react';
import { formatDistanceToNow, format } from 'date-fns';
import { TOURNAMENT_STATUS } from '@/lib/tournamentUtils';

interface CountdownProps {
  targetDate: Date | null;
  status: string;
  lateRegEndDate?: Date | null;
}

const Countdown: React.FC<CountdownProps> = ({ targetDate, status, lateRegEndDate }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second for real-time countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Handle different tournament statuses
  if (status === TOURNAMENT_STATUS.LATE_REG && lateRegEndDate) {
    const timeLeft = lateRegEndDate.getTime() - currentTime.getTime();
    const isExpired = timeLeft <= 0;
    
    return (
      <span className={`font-semibold ${isExpired ? 'text-red-600' : 'text-amber-700 dark:text-amber-500'}`}>
        {isExpired ? 'Late reg ended' : `Late reg ends ${formatDistanceToNow(lateRegEndDate, { addSuffix: true, includeSeconds: true })}`}
      </span>
    );
  }

  if (status === TOURNAMENT_STATUS.RUNNING) {
    return (
      <span className="text-destructive font-semibold">
        Running
      </span>
    );
  }

  if (status === TOURNAMENT_STATUS.FINISHED) {
    return (
      <span className="text-muted-foreground">
        Finished
      </span>
    );
  }

  if (status === TOURNAMENT_STATUS.CANCELLED) {
    return (
      <span className="text-muted-foreground line-through">
        Cancelled
      </span>
    );
  }

  if (!targetDate) {
    return <span className="text-muted-foreground">{status}</span>;
  }

  // Handle registering and upcoming states
  const timeLeft = targetDate.getTime() - currentTime.getTime();
  const isExpired = timeLeft <= 0;

  // Use the status prop to determine what to show, not just time
  if (status === TOURNAMENT_STATUS.LATE_REG) {
    return (
      <span className="text-amber-700 dark:text-amber-500 font-semibold">
        Started
      </span>
    );
  }

  if (status === TOURNAMENT_STATUS.RUNNING) {
    return (
      <span className="text-destructive font-semibold">
        Started
      </span>
    );
  }

  if (isExpired && status === TOURNAMENT_STATUS.REGISTERING) {
    return (
      <span className="text-muted-foreground">
        Started
      </span>
    );
  }

  // Show exact time for tournaments starting within 24 hours
  const hoursUntilStart = timeLeft / (1000 * 60 * 60);
  
  if (hoursUntilStart <= 24) {
    return (
      <div className="flex flex-col">
        <span className="text-sm font-medium">
          {formatDistanceToNow(targetDate, { addSuffix: true, includeSeconds: true })}
        </span>
        <span className="text-xs text-muted-foreground">
          {format(targetDate, 'MMM dd, HH:mm')}
        </span>
      </div>
    );
  }

  return (
    <span className="text-sm">
      {formatDistanceToNow(targetDate, { addSuffix: true })}
    </span>
  );
};

export default Countdown;