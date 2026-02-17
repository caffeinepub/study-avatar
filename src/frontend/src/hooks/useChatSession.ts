import { useMutation } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useAskAvatarQuestion() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (question: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.askAvatarQuestion(question);
    },
  });
}
