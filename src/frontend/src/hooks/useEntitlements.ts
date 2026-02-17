import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGetActivePlanEntitlements() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['entitlements'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActivePlanEntitlements();
    },
    enabled: !!actor && !actorFetching,
  });
}
