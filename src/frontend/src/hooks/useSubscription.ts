import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGetAvailablePlans() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['availablePlans'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAvailablePlans();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetCallerSubscriptionStatus() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['subscriptionStatus'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerSubscriptionStatus();
    },
    enabled: !!actor && !actorFetching,
  });
}
