import { useRef, useCallback } from 'react';

interface NotificationCache {
  [key: string]: Date;
}

export const useNotificationDeduplication = () => {
  const notificationCache = useRef<NotificationCache>({});
  const CACHE_CLEANUP_INTERVAL = 24 * 60 * 60 * 1000; // 24 hours

  /**
   * Generate a unique key for notification deduplication
   */
  const generateNotificationKey = useCallback((
    type: string,
    tournamentId?: number,
    reminderType?: string,
    userId?: number
  ): string => {
    if (tournamentId && reminderType && userId) {
      return `${userId}_${type}_${tournamentId}_${reminderType}`;
    }
    return `${type}_${Date.now()}`;
  }, []);

  /**
   * Check if a notification was already shown within the specified time window
   */
  const hasNotificationBeenShown = useCallback((
    type: string,
    tournamentId?: number,
    reminderType?: string,
    userId?: number,
    timeWindowMinutes: number = 60
  ): boolean => {
    const key = generateNotificationKey(type, tournamentId, reminderType, userId);
    const now = new Date();
    const timeWindow = timeWindowMinutes * 60 * 1000; // Convert to milliseconds

    const cachedTime = notificationCache.current[key];
    if (cachedTime && (now.getTime() - cachedTime.getTime()) < timeWindow) {
      return true;
    }

    return false;
  }, [generateNotificationKey]);

  /**
   * Mark a notification as shown to prevent duplicates
   */
  const markNotificationAsShown = useCallback((
    type: string,
    tournamentId?: number,
    reminderType?: string,
    userId?: number
  ): void => {
    const key = generateNotificationKey(type, tournamentId, reminderType, userId);
    notificationCache.current[key] = new Date();

    // Clean up old cache entries periodically
    cleanupCache();
  }, [generateNotificationKey]);

  /**
   * Clean up old cache entries to prevent memory leaks
   */
  const cleanupCache = useCallback((): void => {
    const now = new Date();
    const entriesToDelete: string[] = [];

    for (const [key, timestamp] of Object.entries(notificationCache.current)) {
      if (now.getTime() - timestamp.getTime() > CACHE_CLEANUP_INTERVAL) {
        entriesToDelete.push(key);
      }
    }

    entriesToDelete.forEach(key => delete notificationCache.current[key]);
  }, []);

  /**
   * Show notification with deduplication
   */
  const showNotificationWithDeduplication = useCallback((
    type: string,
    title: string,
    description?: string,
    tournamentId?: number,
    reminderType?: string,
    userId?: number,
    timeWindowMinutes: number = 60,
    options?: any
  ): boolean => {
    // Check if notification was already shown
    if (hasNotificationBeenShown(type, tournamentId, reminderType, userId, timeWindowMinutes)) {
      console.log(`Notification already shown: ${type} for tournament ${tournamentId}`);
      return false;
    }

    // Show the notification (you can integrate with your toast system here)
    // For now, we'll just log it
    console.log(`Showing notification: ${title} - ${description}`);
    
    // Mark as shown
    markNotificationAsShown(type, tournamentId, reminderType, userId);
    
    return true;
  }, [hasNotificationBeenShown, markNotificationAsShown]);

  /**
   * Get notification statistics for debugging
   */
  const getNotificationStats = useCallback((): { cacheSize: number; cacheEntries: string[] } => {
    return {
      cacheSize: Object.keys(notificationCache.current).length,
      cacheEntries: Object.keys(notificationCache.current)
    };
  }, []);

  return {
    hasNotificationBeenShown,
    markNotificationAsShown,
    showNotificationWithDeduplication,
    getNotificationStats,
    cleanupCache
  };
};


