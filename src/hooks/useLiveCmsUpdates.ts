import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { getRealtimeSocket } from '@/lib/realtime/socket';

interface CmsUpdatedPayload {
  project: 'WASH' | 'WATER';
  sectionId?: string;
  action: string;
}

/**
 * Subscribes to the backend's `cms:WASH` realtime room for the lifetime of
 * the app, and refetches the public CMS content whenever the admin
 * publishes/edits/reorders a section — so pages built from `usePublicContent`
 * (Home, About, Contact, Footer, ...) update live without the visitor needing
 * to refresh the page.
 */
export function useLiveCmsUpdates(): void {
  const queryClient = useQueryClient();

  useEffect(() => {
    const socket = getRealtimeSocket();

    const subscribe = () => socket.emit('cms:subscribe', { project: 'WASH' });

    const handleUpdated = (payload: CmsUpdatedPayload) => {
      if (payload.project !== 'WASH') return;
      void queryClient.invalidateQueries({ queryKey: ['public-content'] });
    };

    socket.on('connect', subscribe);
    socket.on('cms:updated', handleUpdated);

    if (socket.connected) {
      subscribe();
    } else {
      socket.connect();
    }

    return () => {
      socket.off('connect', subscribe);
      socket.off('cms:updated', handleUpdated);
    };
  }, [queryClient]);
}
